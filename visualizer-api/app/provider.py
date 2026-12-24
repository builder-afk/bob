"""The hosted models, all on fal.ai. Model IDs and inputs were checked against fal's
OpenAPI schemas on 2026-12-23 (https://fal.ai/models/<model id>/llms.txt)."""

import asyncio
from typing import Any, Protocol

import httpx
from fal_client import AsyncClient, FalClientHTTPError, FalClientTimeoutError, StorageSettings
from PIL import Image

from .errors import ContentRejected, ProviderFailed, ProviderNotConfigured, ProviderTimeout
from .imaging import decode_image, encode_png

# SAM 2 driven by a text prompt. fal does not host Grounded-SAM 2 or Mask2Former.
SEGMENT_MODEL = "fal-ai/evf-sam"
DEPTH_MODEL = "fal-ai/image-preprocessors/depth-anything/v2"
# Flux.1 Fill [pro] takes no control image, so the depth-locked floor pass runs on
# FLUX.1 [dev] inpainting, which accepts a ControlNet.
FLOOR_MODEL = "fal-ai/flux-general/inpainting"
DEPTH_CONTROLNET = "Shakker-Labs/FLUX.1-dev-ControlNet-Depth"
FURNITURE_MODEL = "fal-ai/flux-pro/v1/fill"

MAX_RESULT_SIDE = 8192
# People's room photos should not sit on fal's CDN for longer than the job needs.
UPLOAD_LIFETIME = StorageSettings(expires_in="1d")


class Provider(Protocol):
    async def segment(self, image: Image.Image, prompts: list[str]) -> list[Image.Image]: ...

    async def depth(self, image: Image.Image) -> Image.Image: ...

    async def inpaint_floor(
        self, image: Image.Image, mask: Image.Image, depth: Image.Image, prompt: str, avoid: str, seed: int
    ) -> Image.Image: ...

    async def inpaint_furniture(
        self, image: Image.Image, mask: Image.Image, prompt: str, seed: int
    ) -> Image.Image: ...


class FalProvider:
    def __init__(self, key: str | None, timeout: int) -> None:
        self.configured = bool(key)
        self.timeout = timeout
        self.client = AsyncClient(key=key, default_timeout=timeout)

    async def segment(self, image: Image.Image, prompts: list[str]) -> list[Image.Image]:
        image_url = await self._upload(image)
        results = await asyncio.gather(
            *(
                self._run(
                    SEGMENT_MODEL,
                    {
                        "image_url": image_url,
                        "prompt": prompt,
                        "semantic_type": True,
                        "mask_only": True,
                        "fill_holes": True,
                    },
                )
                for prompt in prompts
            )
        )
        return list(await asyncio.gather(*(self._download(result["image"]["url"]) for result in results)))

    async def depth(self, image: Image.Image) -> Image.Image:
        result = await self._run(DEPTH_MODEL, {"image_url": await self._upload(image)})
        return await self._download(result["image"]["url"])

    async def inpaint_floor(
        self, image: Image.Image, mask: Image.Image, depth: Image.Image, prompt: str, avoid: str, seed: int
    ) -> Image.Image:
        image_url, mask_url, depth_url = await self._upload_all(image, mask, depth)
        return await self._generate(
            FLOOR_MODEL,
            {
                "prompt": prompt,
                "negative_prompt": avoid,
                "image_url": image_url,
                "mask_url": mask_url,
                "image_size": {"width": image.width, "height": image.height},
                "strength": 1.0,
                "num_inference_steps": 32,
                "guidance_scale": 3.5,
                "controlnets": [
                    {
                        "path": DEPTH_CONTROLNET,
                        "control_image_url": depth_url,
                        # Its authors recommend 0.3 to 0.7. The high end holds the floor
                        # plane; stopping early leaves the last steps free for tile detail.
                        "conditioning_scale": 0.7,
                        "end_percentage": 0.8,
                    }
                ],
                "output_format": "png",
                "seed": seed,
            },
        )

    async def inpaint_furniture(self, image: Image.Image, mask: Image.Image, prompt: str, seed: int) -> Image.Image:
        image_url, mask_url = await self._upload_all(image, mask)
        return await self._generate(
            FURNITURE_MODEL,
            {"prompt": prompt, "image_url": image_url, "mask_url": mask_url, "output_format": "png", "seed": seed},
        )

    async def _generate(self, model: str, arguments: dict[str, Any]) -> Image.Image:
        result = await self._run(model, arguments)
        # A flagged result comes back as a black image, not as an error.
        if any(result.get("has_nsfw_concepts") or []):
            raise ContentRejected("The image model's safety filter rejected this request. Try another prompt.")
        return await self._download(result["images"][0]["url"])

    async def _upload_all(self, *images: Image.Image) -> list[str]:
        return list(await asyncio.gather(*(self._upload(image) for image in images)))

    async def _upload(self, image: Image.Image) -> str:
        if not self.configured:
            raise ProviderNotConfigured("Live generation is off: FAL_KEY is not set on the visualizer API.")
        data = await asyncio.to_thread(encode_png, image)
        try:
            return await self.client.upload(data, "image/png", lifecycle=UPLOAD_LIFETIME)
        except (httpx.HTTPError, FalClientHTTPError) as error:
            raise _translate(error, "upload") from error

    async def _run(self, model: str, arguments: dict[str, Any]) -> dict[str, Any]:
        try:
            return await self.client.subscribe(model, arguments, client_timeout=self.timeout)
        except (httpx.HTTPError, FalClientHTTPError, FalClientTimeoutError) as error:
            raise _translate(error, model) from error

    async def _download(self, url: str) -> Image.Image:
        try:
            async with httpx.AsyncClient(timeout=60, follow_redirects=True) as client:
                response = await client.get(url)
                response.raise_for_status()
        except httpx.HTTPError as error:
            raise _translate(error, "download") from error
        return await asyncio.to_thread(decode_image, response.content, MAX_RESULT_SIDE)


def _translate(error: Exception, step: str) -> ProviderFailed | ProviderTimeout | ProviderNotConfigured:
    if isinstance(error, (FalClientTimeoutError, httpx.TimeoutException)):
        return ProviderTimeout(f"fal.ai took too long ({step}). Try again.")
    status = getattr(error, "status_code", None)
    if status in (401, 403):
        return ProviderNotConfigured("fal.ai refused the API key. Check FAL_KEY and the account's balance.")
    return ProviderFailed(f"fal.ai could not complete the request ({step}{f', HTTP {status}' if status else ''}).")
