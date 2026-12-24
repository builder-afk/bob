"""Pixel work: decoding, masks, the furniture-free depth map and the background lock.

Images are Pillow `RGB`, masks are `L` with only 0 and 255 (255 = may change).
"""

import io

import cv2
import numpy as np
from PIL import Image, ImageOps, UnidentifiedImageError

from .errors import InvalidImage

MIN_SIDE = 256
MAX_ASPECT = 3.0
WORK_SIDE = 1344
WORK_STEP = 16
# Regions smaller than this share of the image are segmentation noise.
MIN_REGION = 0.0005


def decode_image(data: bytes, max_side: int) -> Image.Image:
    """Decode an upload to upright RGB. These pixels are "the original" from here on."""
    try:
        with Image.open(io.BytesIO(data)) as image:
            if image.format not in ("JPEG", "PNG", "WEBP"):
                raise InvalidImage("Use a JPEG, PNG or WebP image.")
            if max(image.size) > max_side:
                raise InvalidImage(f"The image is larger than {max_side} pixels on one side.")
            if min(image.size) < MIN_SIDE:
                raise InvalidImage(f"The image must be at least {MIN_SIDE} pixels on each side.")
            if max(image.size) / min(image.size) > MAX_ASPECT:
                raise InvalidImage("The image is too narrow. Use a photo no longer than 3:1.")
            return ImageOps.exif_transpose(image).convert("RGB")
    except (UnidentifiedImageError, OSError, SyntaxError, Image.DecompressionBombError) as error:
        raise InvalidImage("The file is not a readable image.") from error


def encode_png(image: Image.Image) -> bytes:
    buffer = io.BytesIO()
    image.save(buffer, "PNG", compress_level=3)
    return buffer.getvalue()


def work_size(size: tuple[int, int]) -> tuple[int, int]:
    """The size sent to the models: at most WORK_SIDE long, both sides a multiple of WORK_STEP."""
    scale = min(1.0, WORK_SIDE / max(size))
    width, height = (max(MIN_SIDE, round(side * scale / WORK_STEP) * WORK_STEP) for side in size)
    return width, height


# ── Masks ────────────────────────────────────────────────────────────────────


def to_mask(image: Image.Image, size: tuple[int, int]) -> np.ndarray:
    """A boolean mask at `size` from any greyscale or RGB mask image."""
    return np.asarray(image.convert("L").resize(size, Image.Resampling.BILINEAR)) >= 128


def mask_image(mask: np.ndarray) -> Image.Image:
    return Image.fromarray(mask.astype(np.uint8) * 255)


def _ellipse(radius: int) -> np.ndarray:
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * radius + 1, 2 * radius + 1))


def grow(mask: np.ndarray, radius: int) -> np.ndarray:
    return cv2.dilate(mask.astype(np.uint8), _ellipse(radius)).astype(bool)


def _clean(mask: np.ndarray) -> np.ndarray:
    """Close pinholes and drop specks."""
    radius = max(2, max(mask.shape) // 400)
    closed = cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_CLOSE, _ellipse(radius))
    _, labels, stats, _ = cv2.connectedComponentsWithStats(closed, connectivity=8)
    keep = stats[:, cv2.CC_STAT_AREA] >= MIN_REGION * mask.size
    keep[0] = False
    return keep[labels]


def split_room(floor: np.ndarray, furniture: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Turn raw segmentations into two clean masks that never overlap.

    Furniture wins where both claim a pixel, and grows a little so its soft edges
    are repainted with it. Everything in neither mask is the locked background.
    """
    furniture = _clean(furniture)
    if furniture.any():
        furniture = grow(furniture, max(2, max(furniture.shape) // 250))
    return _clean(floor) & ~furniture, furniture


def furniture_zone(floor: np.ndarray, furniture: np.ndarray) -> np.ndarray:
    """Where pass 2 may paint: the furniture, plus nearby floor to hold its contact shadows."""
    margin = max(4, max(floor.shape) // 40)
    return furniture | (grow(furniture, margin) & floor)


# ── Depth ────────────────────────────────────────────────────────────────────


def empty_room_depth(depth: Image.Image, floor: np.ndarray, furniture: np.ndarray) -> Image.Image:
    """Remove the furniture from a Depth Anything map, so pass 1 is not told to redraw it.

    The map holds relative inverse depth, and a flat plane's inverse depth is linear
    in pixel coordinates. So the floor is a plane `a*x + b*y + c` fitted to the
    visible floor and carried on underneath the furniture. Walls behind the furniture
    are filled in from the walls around it. Seen from inside a room, the nearest
    surface is the visible one, so the result is the larger of the two.
    """
    values = np.asarray(depth.convert("L")).astype(np.float32)
    if not furniture.any():
        return Image.fromarray(values.astype(np.uint8))

    background = _fill_from_background(values, floor | furniture, furniture)
    plane = _fit_floor_plane(values, floor)
    cleared = background if plane is None else np.maximum(background, plane)
    # Blend over a few pixels so the join is not an edge the ControlNet can see.
    weight = cv2.GaussianBlur(furniture.astype(np.float32), (0, 0), max(2, max(floor.shape) / 300))
    weight = np.maximum(weight, furniture)
    result = values * (1 - weight) + cleared * weight
    return Image.fromarray(np.clip(np.rint(result), 0, 255).astype(np.uint8))


def _fill_from_background(values: np.ndarray, unknown: np.ndarray, furniture: np.ndarray) -> np.ndarray:
    # A smooth fill needs no detail, and inpainting is far quicker on a small copy.
    if unknown.all():
        unknown = furniture
    height, width = values.shape
    scale = min(1.0, 256 / max(width, height))
    small = (max(1, round(width * scale)), max(1, round(height * scale)))
    small_values = cv2.resize(values, small, interpolation=cv2.INTER_AREA).astype(np.uint8)
    small_unknown = cv2.resize(unknown.astype(np.uint8), small, interpolation=cv2.INTER_NEAREST)
    small_unknown = cv2.dilate(small_unknown, _ellipse(2))  # shrinking smears edges by a pixel or two
    filled = cv2.inpaint(small_values, small_unknown, 3, cv2.INPAINT_TELEA)
    return cv2.resize(filled, (width, height), interpolation=cv2.INTER_LINEAR).astype(np.float32)


def _fit_floor_plane(values: np.ndarray, floor: np.ndarray) -> np.ndarray | None:
    ys, xs = np.nonzero(floor)
    if len(ys) < 500:
        return None
    step = max(1, len(ys) // 20_000)
    ys, xs = ys[::step].astype(np.float32), xs[::step].astype(np.float32)
    points = np.column_stack([xs, ys, np.ones_like(xs)])
    target = values[ys.astype(int), xs.astype(int)]
    keep = np.ones(len(target), bool)
    for _ in range(4):  # least squares, dropping outliers such as a missed table leg
        coefficients, *_ = np.linalg.lstsq(points[keep], target[keep], rcond=None)
        error = np.abs(points @ coefficients - target)
        keep = error <= max(2.0, 2.5 * float(np.median(error)))
    if coefficients[1] <= 0:  # a floor must come nearer towards the bottom of the photo
        return None
    grid_y, grid_x = np.mgrid[: values.shape[0], : values.shape[1]]
    return (coefficients[0] * grid_x + coefficients[1] * grid_y + coefficients[2]).astype(np.float32)


# ── Compositing ──────────────────────────────────────────────────────────────


def lock_background(original: Image.Image, edited: Image.Image, editable: np.ndarray) -> Image.Image:
    """Take `edited` inside `editable` and the untouched original everywhere else.

    The mask is hard-edged on purpose: a feathered edge would blend generated
    colour into locked pixels. The seam is hidden on the other side instead, by
    `match_tone`, which only ever changes pixels that are then taken from `edited`.
    """
    before = np.asarray(original)
    after = np.asarray(edited.resize(original.size, Image.Resampling.LANCZOS))
    after = match_tone(before, after, ~editable)
    return Image.fromarray(np.where(editable[..., None], after, before))


def match_tone(before: np.ndarray, after: np.ndarray, reference: np.ndarray) -> np.ndarray:
    """Cancel the slight colour shift a model adds, measured on pixels that should not have moved.

    The shift is spread inwards from the edge of the mask and fades with distance.
    It is capped, so a real change next to the edge cannot tint the result.
    """
    known = reference.astype(np.float32)
    shift = np.clip(before.astype(np.float32) - after, -12, 12) * known[..., None]
    sigma = max(4.0, max(known.shape) / 60)
    near = cv2.GaussianBlur(known, (0, 0), sigma)
    spread = cv2.GaussianBlur(shift, (0, 0), sigma)
    # blur(shift) / blur(known) is the local average shift; times blur(known) is the
    # fade-out. The two cancel, except that at the edge itself `near` is about a half.
    corrected = after + spread / np.maximum(near, 0.5)[..., None]
    return np.clip(np.rint(corrected), 0, 255).astype(np.uint8)
