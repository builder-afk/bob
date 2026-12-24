import io
from pathlib import Path

import numpy as np
import pytest
from conftest import photo
from PIL import Image

from app import imaging

DEMO = Path(__file__).resolve().parents[2] / "public" / "visualizer" / "living-room"


def test_lock_background_keeps_every_locked_pixel_for_any_mask() -> None:
    original, noise = photo(), np.random.default_rng(2)
    edited = Image.fromarray(noise.integers(0, 256, np.asarray(original).shape, dtype=np.uint8))
    editable = noise.random((original.height, original.width)) > 0.5
    result = np.asarray(imaging.lock_background(original, edited, editable))
    assert np.array_equal(result[~editable], np.asarray(original)[~editable])


def test_match_tone_removes_a_colour_shift_at_the_seam() -> None:
    before = np.full((300, 300, 3), 120, np.uint8)
    editable = np.zeros((300, 300), bool)
    editable[100:] = True
    after = imaging.match_tone(before, before + 8, ~editable)
    assert abs(int(after[101, 150, 0]) - 120) <= 2
    assert after[299, 150, 0] == 128  # far from the seam the model's colour is left alone


def test_split_room_never_overlaps_and_drops_specks() -> None:
    floor, furniture = np.zeros((400, 600), bool), np.zeros((400, 600), bool)
    floor[200:] = True
    furniture[150:300, 200:400] = True
    furniture[10, 10] = True
    clean_floor, clean_furniture = imaging.split_room(floor, furniture)
    assert not (clean_floor & clean_furniture).any()
    assert not clean_furniture[:50].any()
    assert clean_furniture[149, 300]  # grown past its edge


def test_furniture_zone_adds_only_floor() -> None:
    floor, furniture = np.zeros((400, 600), bool), np.zeros((400, 600), bool)
    floor[250:] = True
    furniture[150:250, 200:400] = True
    zone = imaging.furniture_zone(floor, furniture)
    assert zone[255, 300] and not zone[145, 300]
    assert not (zone & ~(floor | furniture)).any()


def test_empty_room_depth_replaces_furniture_with_floor_and_wall() -> None:
    height, width = 400, 600
    rows = np.arange(height, dtype=np.float32)[:, None].repeat(width, 1)
    room = np.maximum(60, (rows - 200) * 0.9 + 60)  # a back wall, then a floor coming nearer
    floor, furniture = rows >= 200, np.zeros((height, width), bool)
    furniture[150:320, 200:400] = True
    seen = np.where(furniture, 230, room).astype(np.uint8)
    cleared = np.asarray(imaging.empty_room_depth(Image.fromarray(seen), floor & ~furniture, furniture))
    assert np.abs(cleared.astype(float) - room).max() < 6


def test_decode_image_applies_exif_rotation() -> None:
    exif = Image.Exif()
    exif[0x0112] = 6
    buffer = io.BytesIO()
    Image.new("RGB", (600, 400)).save(buffer, "JPEG", exif=exif)
    assert imaging.decode_image(buffer.getvalue(), 4096).size == (400, 600)


@pytest.mark.parametrize("size", [(4032, 3024), (1500, 1000), (300, 900)])
def test_work_size_suits_the_models(size: tuple[int, int]) -> None:
    width, height = imaging.work_size(size)
    assert width % 16 == height % 16 == 0
    assert max(width, height) <= imaging.WORK_SIDE
    assert abs(width / height - size[0] / size[1]) < 0.12 * size[0] / size[1]


def test_demo_patches_share_one_hard_edged_mask() -> None:
    """The sample room's patches must leave exactly the same pixels to the base photo."""
    alphas = [np.asarray(Image.open(path).convert("RGBA"))[..., 3] for path in sorted(DEMO.glob("*--*.webp"))]
    assert len(alphas) == 19
    assert set(np.unique(alphas[0])) == {0, 255}
    assert all(np.array_equal(alpha, alphas[0]) for alpha in alphas)
    assert not alphas[0][:180].any()  # the ceiling
