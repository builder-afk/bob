import io
from collections.abc import Iterator
from pathlib import Path

import numpy as np
import pytest
from fastapi.testclient import TestClient
from PIL import Image

from app.config import Settings
from app.routes import get_provider
from main import create_app

WIDTH, HEIGHT = 900, 600
BASE_URL = "http://visualizer.test"


def photo() -> Image.Image:
    """A noisy picture, so that any pixel moved, blurred or recompressed shows up."""
    return Image.fromarray(np.random.default_rng(1).integers(0, 256, (HEIGHT, WIDTH, 3), dtype=np.uint8))


def mask(top: int, left: int, bottom: int, right: int) -> Image.Image:
    values = np.zeros((HEIGHT, WIDTH), np.uint8)
    values[top:bottom, left:right] = 255
    return Image.fromarray(values)


def png(image: Image.Image) -> bytes:
    buffer = io.BytesIO()
    image.save(buffer, "PNG")
    return buffer.getvalue()


class FakeProvider:
    """Stands in for fal.ai. Its inpainting is as careless as a model can be: it repaints
    every pixel, the locked ones included, and returns a slightly different size."""

    def __init__(self) -> None:
        self.calls: list[str] = []
        self.prompts: list[str] = []
        self.floor = mask(350, 0, HEIGHT, WIDTH)
        self.furniture = mask(280, 250, 480, 600)

    async def segment(self, image: Image.Image, prompts: list[str]) -> list[Image.Image]:
        self.calls.append("segment")
        self.prompts = prompts
        nothing = mask(0, 0, 0, 0)
        found = {0: self.floor, 1: self.furniture}
        return [found.get(index, nothing).resize(image.size) for index in range(len(prompts))]

    async def depth(self, image: Image.Image) -> Image.Image:
        self.calls.append("depth")
        ramp = np.linspace(0, 255, image.height, dtype=np.uint8)[:, None].repeat(image.width, 1)
        return Image.fromarray(ramp)

    async def inpaint_floor(self, image, mask, depth, prompt, avoid, seed) -> Image.Image:
        assert image.size == mask.size == depth.size
        self.calls.append("floor")
        return Image.new("RGB", (image.width - 16, image.height), (200, 40, 40))

    async def inpaint_furniture(self, image, mask, prompt, seed) -> Image.Image:
        assert image.size == mask.size
        self.calls.append("furniture")
        return Image.new("RGB", (image.width, image.height + 16), (40, 40, 200))


@pytest.fixture
def settings(tmp_path: Path) -> Settings:
    return Settings(_env_file=None, fal_key=None, storage_dir=tmp_path, public_base_url=BASE_URL, max_upload_mb=2)


@pytest.fixture
def provider() -> FakeProvider:
    return FakeProvider()


@pytest.fixture
def client(settings: Settings, provider: FakeProvider) -> Iterator[TestClient]:
    app = create_app(settings)
    app.dependency_overrides[get_provider] = lambda: provider
    with TestClient(app, base_url=BASE_URL) as test_client:
        yield test_client
