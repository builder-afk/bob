import io

import numpy as np
import pytest
from conftest import BASE_URL, HEIGHT, WIDTH, FakeProvider, mask, photo, png
from fastapi.testclient import TestClient
from PIL import Image

from app.config import Settings
from app.errors import ProviderTimeout
from app.schemas import RoomType
from main import create_app

PROMPTS = {"tile_prompt": "herringbone oak planks", "furniture_prompt": "mid-century sofa"}


def segment(client: TestClient, image: Image.Image) -> dict:
    response = client.post("/api/segment-room", files={"image": ("room.png", png(image), "image/png")})
    assert response.status_code == 200, response.text
    return response.json()


def variation_body(room: dict, **changes: object) -> dict:
    urls = {key: room[key] for key in ("image_url", "floor_mask_url", "furniture_mask_url")}
    return {**urls, **PROMPTS, **changes}


def fetch(client: TestClient, url: str) -> np.ndarray:
    response = client.get(url)
    assert response.status_code == 200
    return np.asarray(Image.open(io.BytesIO(response.content)))


def test_segment_room_returns_binary_masks_that_cover_the_image_exactly_once(client: TestClient) -> None:
    room = segment(client, photo())
    masks = [fetch(client, room[f"{name}_mask_url"]) for name in ("floor", "furniture", "locked_background")]
    assert all(set(np.unique(values)) <= {0, 255} for values in masks)
    assert np.array_equal(sum(values.astype(int) for values in masks), np.full((HEIGHT, WIDTH), 255))
    assert (room["width"], room["height"]) == (WIDTH, HEIGHT)
    assert 0.2 < room["floor_coverage"] < 0.5


@pytest.mark.parametrize("room_type", list(RoomType))
def test_room_type_decides_what_counts_as_furniture(
    client: TestClient, provider: FakeProvider, room_type: RoomType
) -> None:
    files = {"image": ("room.png", png(photo()), "image/png")}
    assert client.post("/api/segment-room", files=files, data={"room_type": room_type}).status_code == 200
    # A kitchen's cabinets and island are fixed, so it must not ask for "all furniture".
    assert ("all furniture" in provider.prompts) == (
        room_type not in {RoomType.KITCHEN, RoomType.PATIO, RoomType.TERRACE, RoomType.GARDEN}
    )


def test_unknown_room_type_is_refused(client: TestClient, provider: FakeProvider) -> None:
    files = {"image": ("room.png", png(photo()), "image/png")}
    response = client.post("/api/segment-room", files=files, data={"room_type": "spaceship"})
    assert response.status_code == 422
    assert set(response.json()) == {"code", "detail"}
    assert provider.calls == []


def test_locked_background_is_identical_to_the_original(client: TestClient, provider: FakeProvider) -> None:
    original = photo()
    room = segment(client, original)
    response = client.post("/api/generate-variation", json=variation_body(room))
    assert response.status_code == 200, response.text

    before, after = np.asarray(original), fetch(client, response.json()["image_url"])
    locked = fetch(client, room["locked_background_mask_url"]) == 255
    assert after.shape == before.shape
    assert locked.mean() > 0.4
    assert np.array_equal(after[locked], before[locked])

    # And the rest really was repainted: blue where furniture goes, red on open floor.
    assert (after[~locked] != before[~locked]).any(axis=1).mean() > 0.99
    assert after[400, 400, 2] > after[400, 400, 0]
    assert after[580, 20, 0] > after[580, 20, 2]
    assert provider.calls == ["segment", "depth", "floor", "furniture"]


def test_new_furniture_on_the_same_floor_reuses_pass_one(client: TestClient, provider: FakeProvider) -> None:
    room = segment(client, photo())
    client.post("/api/generate-variation", json=variation_body(room))
    client.post("/api/generate-variation", json=variation_body(room, furniture_prompt="leather sofa"))
    client.post("/api/generate-variation", json=variation_body(room))  # already made
    assert provider.calls == ["segment", "depth", "floor", "furniture", "furniture"]


def test_room_without_furniture_only_gets_a_floor(client: TestClient, provider: FakeProvider) -> None:
    provider.furniture = mask(0, 0, 0, 0)
    room = segment(client, photo())
    assert room["furniture_coverage"] == 0
    response = client.post("/api/generate-variation", json=variation_body(room))
    assert response.json()["furniture_applied"] is False
    assert provider.calls == ["segment", "depth", "floor"]


def test_room_without_a_floor_is_refused(client: TestClient, provider: FakeProvider) -> None:
    provider.floor = mask(0, 0, 0, 0)
    response = client.post("/api/segment-room", files={"image": ("room.png", png(photo()), "image/png")})
    assert (response.status_code, response.json()["code"]) == (422, "no_floor_found")


@pytest.mark.parametrize(
    ("data", "status", "code"),
    [
        (b"not an image", 422, "invalid_image"),
        (b"", 422, "invalid_image"),
        (png(Image.new("RGB", (100, 100))), 422, "invalid_image"),
        (png(Image.new("RGB", (2000, 300))), 422, "invalid_image"),
        (png(photo())[:5000], 422, "invalid_image"),
        (bytes(2 * 1024 * 1024 + 1), 413, "file_too_large"),
    ],
    ids=["text", "empty", "too small", "too narrow", "cut off", "too large"],
)
def test_bad_uploads_are_refused(client: TestClient, data: bytes, status: int, code: str) -> None:
    response = client.post("/api/segment-room", files={"image": ("room.png", data, "image/png")})
    assert (response.status_code, response.json()["code"]) == (status, code)


@pytest.mark.parametrize(
    "url",
    [
        "http://127.0.0.1:8000/x.png",
        "http://169.254.169.254/latest/meta-data",
        "http://localhost/x.png",
        "http://[::1]/x.png",
        "file:///etc/passwd",
        "nonsense",
        f"{BASE_URL}/files/../main.py",
        f"{BASE_URL}/files/missing.png",
    ],
)
def test_unsafe_or_missing_image_urls_are_refused(client: TestClient, url: str) -> None:
    response = client.post("/api/segment-room", data={"image_url": url})
    assert (response.status_code, response.json()["code"]) == (422, "invalid_image")


def test_segment_room_needs_exactly_one_source(client: TestClient) -> None:
    neither = client.post("/api/segment-room")
    both = client.post(
        "/api/segment-room", files={"image": ("a.png", png(photo()), "image/png")}, data={"image_url": "https://a.b/c"}
    )
    assert neither.status_code == both.status_code == 422


def test_generate_variation_validates_its_body(client: TestClient) -> None:
    room = segment(client, photo())
    for body in ({}, variation_body(room, tile_prompt="  "), variation_body(room, seed=-1)):
        response = client.post("/api/generate-variation", json=body)
        assert (response.status_code, response.json()["code"]) == (422, "invalid_request")
        assert isinstance(response.json()["detail"], str)


def test_masks_of_another_size_are_refused(client: TestClient) -> None:
    room = segment(client, photo())
    other = segment(client, photo().resize((WIDTH, HEIGHT + 60)))
    response = client.post(
        "/api/generate-variation", json=variation_body(room, floor_mask_url=other["floor_mask_url"])
    )
    assert (response.status_code, response.json()["code"]) == (422, "invalid_image")


def test_provider_errors_reach_the_caller(client: TestClient, provider: FakeProvider) -> None:
    room = segment(client, photo())

    async def time_out(*_: object) -> None:
        raise ProviderTimeout("fal.ai took too long.")

    provider.inpaint_furniture = time_out
    response = client.post("/api/generate-variation", json=variation_body(room))
    assert (response.status_code, response.json()["code"]) == (504, "provider_timeout")


def test_without_a_key_the_server_runs_and_says_why_it_cannot_generate(settings: Settings) -> None:
    with TestClient(create_app(settings)) as client:
        assert client.get("/health").json() == {"status": "ok", "provider_configured": False}
        response = client.post("/api/segment-room", files={"image": ("room.png", png(photo()), "image/png")})
    assert (response.status_code, response.json()["code"]) == (503, "provider_not_configured")
