"""What is sent to fal.ai, with fal's client replaced. No network, no key."""

import asyncio
import io

import httpx
import pytest
from conftest import png
from fal_client import FalClientHTTPError, FalClientTimeoutError
from PIL import Image

from app import provider as fal
from app.errors import ContentRejected, ProviderFailed, ProviderNotConfigured, ProviderTimeout

IMAGE = Image.new("RGB", (512, 512))
WHITE = (255, 255, 255)
DEPTH = Image.new("RGB", (512, 512), WHITE)
MASK = Image.new("L", (512, 512), 255)


class FakeFalClient:
    def __init__(self, result: dict | Exception) -> None:
        self.result = result
        self.uploads: list[str] = []
        self.calls: list[tuple[str, dict]] = []

    async def upload(self, data: bytes, content_type: str, **_: object) -> str:
        # Uploads run in parallel, so name them by content and not by order.
        picture = Image.open(io.BytesIO(data))
        name = {"L": "mask"}.get(picture.mode, "depth" if picture.getpixel((0, 0)) == WHITE else "photo")
        self.uploads.append(name)
        return f"https://fal.test/{name}.png"

    async def subscribe(self, model: str, arguments: dict, **_: object) -> dict:
        self.calls.append((model, arguments))
        if isinstance(self.result, Exception):
            raise self.result
        return self.result


@pytest.fixture
def make(monkeypatch: pytest.MonkeyPatch):
    async def download(_: httpx.AsyncClient, url: str) -> httpx.Response:
        return httpx.Response(200, content=png(IMAGE), request=httpx.Request("GET", url))

    monkeypatch.setattr(httpx.AsyncClient, "get", download)

    def build(result: dict | Exception) -> tuple[fal.FalProvider, FakeFalClient]:
        provider = fal.FalProvider("test-key", 30)
        provider.client = FakeFalClient(result)
        return provider, provider.client

    return build


GENERATED = {"images": [{"url": "https://fal.test/out.png"}], "has_nsfw_concepts": [False]}


def test_floor_pass_is_conditioned_on_the_depth_map(make) -> None:
    provider, client = make(GENERATED)
    asyncio.run(provider.inpaint_floor(IMAGE, MASK, DEPTH, "oak", "sofa", 7))
    model, arguments = client.calls[0]
    assert model == "fal-ai/flux-general/inpainting"
    assert arguments["image_url"].endswith("/photo.png") and arguments["mask_url"].endswith("/mask.png")
    assert arguments["controlnets"][0]["path"] == fal.DEPTH_CONTROLNET
    assert arguments["controlnets"][0]["control_image_url"].endswith("/depth.png")
    assert arguments["image_size"] == {"width": 512, "height": 512}


def test_furniture_pass_uses_fill_pro_with_only_inputs_it_accepts(make) -> None:
    provider, client = make(GENERATED)
    asyncio.run(provider.inpaint_furniture(IMAGE, MASK, "sofa", 7))
    model, arguments = client.calls[0]
    assert model == "fal-ai/flux-pro/v1/fill"
    assert set(arguments) == {"prompt", "image_url", "mask_url", "output_format", "seed"}


def test_segmentation_uploads_the_photo_once(make) -> None:
    provider, client = make({"image": {"url": "https://fal.test/mask.png"}})
    masks = asyncio.run(provider.segment(IMAGE, ["floor", "furniture"]))
    assert (len(masks), client.uploads) == (2, ["photo"])
    assert [arguments["prompt"] for _, arguments in client.calls] == ["floor", "furniture"]


def http_error(status: int) -> FalClientHTTPError:
    response = httpx.Response(status, request=httpx.Request("POST", "https://fal.test"))
    return FalClientHTTPError("failed", status, {}, response)


@pytest.mark.parametrize(
    ("failure", "expected"),
    [
        (http_error(500), ProviderFailed),
        (http_error(401), ProviderNotConfigured),
        (FalClientTimeoutError(30), ProviderTimeout),
        (httpx.ConnectError("offline"), ProviderFailed),
        ({**GENERATED, "has_nsfw_concepts": [True]}, ContentRejected),
    ],
    ids=["server error", "bad key", "timeout", "offline", "flagged"],
)
def test_failures_become_clear_errors(make, failure, expected) -> None:
    provider, _ = make(failure)
    with pytest.raises(expected):
        asyncio.run(provider.inpaint_furniture(IMAGE, MASK, "sofa", 7))
