"""Image files on local disk, and safe loading of images by URL."""

import asyncio
import hashlib
import ipaddress
import socket
import time
from pathlib import Path
from urllib.parse import urljoin, urlsplit

import httpx
from PIL import Image

from .errors import FileTooLarge, InvalidImage
from .imaging import decode_image, encode_png

FILES_ROUTE = "/files"
MAX_REDIRECTS = 3


class ImageStore:
    def __init__(self, root: Path, public_base_url: str, max_bytes: int, max_side: int) -> None:
        self.root = root
        self.base_url = f"{public_base_url.rstrip('/')}{FILES_ROUTE}/"
        self.max_bytes = max_bytes
        self.max_side = max_side
        self.root.mkdir(parents=True, exist_ok=True)

    def purge_older_than(self, hours: int) -> None:
        cutoff = time.time() - hours * 3600
        for path in self.root.glob("*.png"):
            if path.stat().st_mtime < cutoff:
                path.unlink(missing_ok=True)

    @staticmethod
    def key(*parts: str | bytes) -> str:
        """A file name derived from its inputs, so repeated work is found again."""
        digest = hashlib.sha256()
        for part in parts:
            data = part.encode() if isinstance(part, str) else part
            digest.update(len(data).to_bytes(8, "big") + data)
        return f"{digest.hexdigest()[:40]}.png"

    def url(self, name: str) -> str:
        return self.base_url + name

    async def save(self, image: Image.Image, name: str | None = None) -> str:
        """Write a lossless PNG and return its name (content-derived when none is given)."""
        return await asyncio.to_thread(self._save, image, name)

    def _save(self, image: Image.Image, name: str | None) -> str:
        data = encode_png(image)
        name = name or self.key(data)
        # Write then rename, so a concurrent reader never sees half a file.
        partial = self.root / f"{name}.{time.monotonic_ns()}.part"
        partial.write_bytes(data)
        partial.replace(self.root / name)
        return name

    async def find(self, name: str) -> Image.Image | None:
        path = self.root / name
        if not path.is_file():
            return None
        return await asyncio.to_thread(lambda: decode_image(path.read_bytes(), self.max_side))

    async def load_url(self, url: str) -> Image.Image:
        """Load one of our own files from disk, or fetch an image from the public internet."""
        if url.startswith(self.base_url):
            name = url.removeprefix(self.base_url)
            image = await self.find(name) if "/" not in name and name.endswith(".png") else None
            if image is None:
                raise InvalidImage("That image is no longer stored. Segment the room again.")
            return image
        data = await self._fetch(url)
        return await asyncio.to_thread(decode_image, data, self.max_side)

    async def _fetch(self, url: str) -> bytes:
        async with httpx.AsyncClient(timeout=20, follow_redirects=False) as client:
            try:
                for _ in range(MAX_REDIRECTS + 1):
                    await _require_public_host(url)
                    async with client.stream("GET", url) as response:
                        if response.is_redirect:
                            url = urljoin(url, response.headers["location"])
                            continue
                        response.raise_for_status()
                        data = bytearray()
                        async for chunk in response.aiter_bytes():
                            data += chunk
                            if len(data) > self.max_bytes:
                                raise FileTooLarge(f"The image is larger than {self.max_bytes // 1024**2} MB.")
                        return bytes(data)
            except httpx.HTTPError as error:
                raise InvalidImage("The image URL could not be downloaded.") from error
        raise InvalidImage("The image URL redirects too many times.")


async def _require_public_host(url: str) -> None:
    """Refuse addresses inside our own network, so a URL cannot be used to probe it."""
    parts = urlsplit(url)
    if parts.scheme not in ("http", "https") or not parts.hostname:
        raise InvalidImage("The image URL must be a public http or https address.")
    try:
        port = parts.port or (443 if parts.scheme == "https" else 80)
        found = await asyncio.get_running_loop().getaddrinfo(parts.hostname, port, type=socket.SOCK_STREAM)
    except (OSError, ValueError) as error:
        raise InvalidImage("The image URL's host could not be found.") from error
    if any(not ipaddress.ip_address(info[4][0]).is_global for info in found):
        raise InvalidImage("The image URL must be a public http or https address.")
