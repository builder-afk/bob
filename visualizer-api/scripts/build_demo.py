"""Pre-generate the sample rooms' variations for the website. Needs no API key.

    .venv/bin/python scripts/build_demo.py            every room
    .venv/bin/python scripts/build_demo.py kitchen    one room

Each room's photos in `public/trick/` were all taken from one fixed camera, so
furniture can be lifted straight out of them. Only the floors are drawn here: each
tile is laid out in metres on the real floor plane, projected through the photo's
own perspective, then lit with the light and contact shadows measured from the
photos. This is not the AI pipeline. It produces the same kind of result, through
the same `lock_background` step.

Output: transparent WebP patches in `public/visualizer/<room>/`. A patch is clear
wherever the background is locked, so on screen those pixels are the base photo
itself. The rooms themselves are described in `demo_rooms.py`.
"""

import sys
from collections.abc import Callable
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

API_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(API_ROOT))

from app.imaging import grow, lock_background  # noqa: E402
from demo_rooms import EMPTY, ORIGINAL, ROOMS, Outline, Room  # noqa: E402

PHOTOS = API_ROOT.parent / "public" / "trick"
OUTPUT = API_ROOT.parent / "public" / "visualizer"

WIDTH, HEIGHT = 1500, 1000
SAMPLES = 4  # per axis, for smooth tile edges in the distance

Texture = Callable[[np.ndarray, np.ndarray], np.ndarray]


def load(name: str) -> np.ndarray:
    return np.asarray(Image.open(PHOTOS / f"{name}.webp").convert("RGB")).astype(np.float32)


# ── Tile textures: colour (0 to 255) at a point on the floor, in metres ──────


def hash01(*keys: np.ndarray) -> np.ndarray:
    """A repeatable pseudo-random number for each integer cell."""
    value = sum(key * factor for key, factor in zip(keys, (127.1, 311.7, 74.7), strict=False))
    return np.modf(np.abs(np.sin(value) * 43758.5453))[0]


def noise(x: np.ndarray, y: np.ndarray, seed: float = 0.0) -> np.ndarray:
    """Smooth value noise, 0 to 1."""
    cell_x, cell_y = np.floor(x), np.floor(y)
    fx, fy = x - cell_x, y - cell_y
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    corner = lambda dx, dy: hash01(cell_x + dx, cell_y + dy, np.full_like(x, seed))  # noqa: E731
    top = corner(0, 0) * (1 - fx) + corner(1, 0) * fx
    bottom = corner(0, 1) * (1 - fx) + corner(1, 1) * fx
    return top * (1 - fy) + bottom * fy


def fractal(x: np.ndarray, y: np.ndarray, seed: float, octaves: int = 4) -> np.ndarray:
    total = sum(noise(x * 2**i, y * 2**i, seed + i) / 2**i for i in range(octaves))
    return total / sum(1 / 2**i for i in range(octaves))


def mix(low: tuple[int, int, int], high: tuple[int, int, int], amount: np.ndarray) -> np.ndarray:
    return np.array(low) + (np.array(high) - np.array(low)) * np.clip(amount, 0, 1)[..., None]


def herringbone_oak(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    plank, ratio = 0.11, 5  # an 11 cm x 55 cm plank
    # Turn 45 degrees, then find which plank each unit cell belongs to.
    u, v = (x + z) / np.sqrt(2) / plank, (z - x) / np.sqrt(2) / plank
    col, row = np.floor(u), np.floor(v)
    step = np.mod(col - row, 2 * ratio)
    across = step < ratio
    along = np.where(across, u - (col - step), v - (row - (2 * ratio - 1 - step)))
    side = np.where(across, v - row, u - col)
    plank_a = np.where(across, col - step, col)
    plank_b = np.where(across, row, row - (2 * ratio - 1 - step))
    tone = hash01(plank_a, plank_b, across.astype(float))
    grain = fractal(along * 0.7 + tone * 90, side * 7 + tone * 40, 3)
    fine = noise(along * 3 + tone * 50, side * 34, 8)
    color = mix((150, 108, 68), (214, 172, 122), 0.62 * tone + 0.5 * grain + 0.12 * fine - 0.12)
    edge = np.minimum(np.minimum(side, 1 - side), np.minimum(along, ratio - along)) * plank
    return color * (0.55 + 0.45 * np.clip(edge / 0.0022, 0, 1))[..., None]


def terracotta(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    size, joint = 0.30, 0.006
    col, row = np.floor(x / size), np.floor(z / size)
    u, v = x - col * size, z - row * size
    tone = hash01(col, row, np.full_like(x, 5.0))
    cloud = fractal(x * 9 + tone * 30, z * 9, 11)
    speck = noise(x * 160, z * 160, 21)
    color = mix((156, 82, 54), (206, 124, 86), 0.55 * tone + 0.55 * cloud - 0.05) + ((speck - 0.5) * 12)[..., None]
    edge = np.minimum(np.minimum(u, size - u), np.minimum(v, size - v))
    grout = mix((172, 152, 132), (190, 172, 152), noise(x * 60, z * 60, 2))
    return grout + (color - grout) * np.clip((edge - joint / 2) / 0.0025, 0, 1)[..., None]


def calacatta(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    size_x, size_z, joint = 0.60, 1.20, 0.002
    row = np.floor(x / size_x)
    shifted = z + (row % 2) * size_z / 2
    col = np.floor(shifted / size_z)
    slab = hash01(row, col, np.full_like(x, 9.0))
    # Each slab is cut from a different part of the stone.
    sx, sz = x + slab * 37, z + slab * 53
    warp = fractal(sx * 1.6, sz * 1.6, 31, 5)
    wave = np.abs(np.sin((sx * 2.1 + sz * 1.3 + warp * 5.2) * 1.5))
    veins = np.clip(1 - wave / 0.16, 0, 1) ** 1.6 * (0.35 + 0.65 * noise(sx * 2.4, sz * 2.4, 41))
    hairline = np.clip(1 - np.abs(np.sin((sx * 1.4 - sz * 2.2 + warp * 7) * 2.3)) / 0.05, 0, 1) * 0.35
    color = mix((210, 207, 201), (228, 225, 219), fractal(sx * 1.2, sz * 1.2, 51))
    color = color + (np.array((112, 102, 90)) - color) * np.clip(veins * 0.85 + hairline, 0, 1)[..., None]
    u, v = x - row * size_x, shifted - col * size_z
    edge = np.minimum(np.minimum(u, size_x - u), np.minimum(v, size_z - v))
    return color * (0.78 + 0.22 * np.clip((edge - joint / 2) / 0.002, 0, 1))[..., None]


def travertine(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    size, joint = 0.60, 0.006
    row = np.floor(z / size)
    shifted = x + (row % 2) * size / 2
    col = np.floor(shifted / size)
    slab = hash01(row, col, np.full_like(x, 4.0))
    # Soft bands run along each slab, with small darker pits.
    bands = fractal((x + slab * 31) * 1.8, (z + slab * 17) * 13, 61)
    pits = np.clip((noise(x * 42, z * 95, 71) - 0.8) / 0.12, 0, 1)
    color = mix((178, 158, 132), (216, 201, 178), 0.3 * slab + 0.85 * bands - 0.08)
    color = color * (1 - 0.16 * pits)[..., None]
    u, v = shifted - col * size, z - row * size
    edge = np.minimum(np.minimum(u, size - u), np.minimum(v, size - v))
    return color * (0.66 + 0.34 * np.clip((edge - joint / 2) / 0.003, 0, 1))[..., None]


def teak_decking(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    board, gap, length = 0.14, 0.006, 2.4
    row = np.floor(x / board)
    along = z / length + hash01(row, np.zeros_like(x), np.full_like(x, 6.0))
    tone = hash01(row, np.floor(along), np.full_like(x, 7.0))
    side = x - row * board
    grain = fractal(z * 1.6 + tone * 60, side * 60 + tone * 30, 81)
    color = mix((128, 84, 52), (190, 136, 90), 0.5 * tone + 0.65 * grain - 0.1)
    end = np.minimum(np.mod(along, 1), 1 - np.mod(along, 1)) * length
    edge = np.minimum(np.minimum(side, board - side), end)
    return color * (0.3 + 0.7 * np.clip((edge - gap / 2) / 0.003, 0, 1))[..., None]


# name -> texture, and how much of the room it mirrors
FLOORS: dict[str, tuple[Texture, float]] = {
    "herringbone-oak": (herringbone_oak, 0.05),
    "matte-terracotta": (terracotta, 0.0),
    "calacatta-marble": (calacatta, 0.22),
    "travertine-pavers": (travertine, 0.0),
    "teak-decking": (teak_decking, 0.0),
}


def project(texture: Texture, room: Room) -> np.ndarray:
    """Lay the texture on the floor plane, square to the walls, and photograph it."""
    top = min(y for _, y in room.outline)
    ys, xs = np.mgrid[top:HEIGHT, 0:WIDTH].astype(np.float64)
    turn_cos, turn_sin = np.cos(room.yaw), np.sin(room.yaw)
    total = np.zeros((*ys.shape, 3))
    for i in range(SAMPLES):
        for j in range(SAMPLES):
            drop = ys + (i + 0.5) / SAMPLES - room.horizon
            x = room.camera_height_m * (xs + (j + 0.5) / SAMPLES - room.center_x) / drop
            z = room.camera_height_m * room.focal / drop
            total += texture(x * turn_cos - z * turn_sin, x * turn_sin + z * turn_cos)
    image = np.zeros((HEIGHT, WIDTH, 3), np.float32)
    image[top:] = total / SAMPLES**2
    return image


# ── Light and shadow, measured from the photos ───────────────────────────────


def blur(values: np.ndarray, sigma: float) -> np.ndarray:
    return cv2.GaussianBlur(values, (0, 0), sigma)


def masked_blur(values: np.ndarray, weight: np.ndarray, sigma: float) -> np.ndarray:
    return blur(values * weight, sigma) / np.maximum(blur(weight, sigma), 1e-4)


def luminance(image: np.ndarray) -> np.ndarray:
    return image @ np.array([0.299, 0.587, 0.114], np.float32)


def fill(outlines: list[Outline]) -> np.ndarray:
    area = np.zeros((HEIGHT, WIDTH), np.uint8)
    for outline in outlines:
        cv2.fillPoly(area, [np.array(outline, np.int32)], 1)
    return area.astype(bool)


def matched_floor(photo: np.ndarray, empty: np.ndarray, floor: np.ndarray) -> np.ndarray:
    """How much of each pixel is bare floor (0 to 1), found by comparing with the empty room.

    Where the floor is bare, its grain is the same in both photos, even in shadow. A rug
    or a chair hides the grain, so the two stop matching.
    """

    def detail(image: np.ndarray) -> np.ndarray:
        level = luminance(image) / 255
        return level - blur(level, 5)

    ours, theirs = detail(photo), detail(empty)
    match = blur(ours * theirs, 5) / np.sqrt(blur(ours**2, 5) * blur(theirs**2, 5) + 1e-9)
    # Shadow darkens every channel alike, so a change of hue, or more light, is an object.
    now, before = blur(photo, 1.0) + 4, blur(empty, 1.0) + 4
    ratio = now / before
    brightness = ratio.mean(2)
    tint = (ratio.max(2) - ratio.min(2)) / np.maximum(brightness, 0.05)
    plausible = (tint < 0.2) & (brightness < 1.22) & (brightness > 0.12)

    solid = lambda mask, size: cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_OPEN, np.ones((size, size), np.uint8))  # noqa: E731
    sure = cv2.morphologyEx(((match > 0.42) & floor).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    sure = solid(sure, 9) & plausible
    near = grow(sure.astype(bool), 9) & plausible & floor
    labels = np.full(floor.shape, cv2.GC_BGD, np.uint8)
    labels[near] = cv2.GC_PR_FGD
    labels[near & (match < 0.15)] = cv2.GC_PR_BGD
    labels[cv2.erode(sure.astype(np.uint8), np.ones((7, 7), np.uint8)) == 1] = cv2.GC_FGD
    pixels = cv2.cvtColor(photo.astype(np.uint8), cv2.COLOR_RGB2BGR)
    cv2.grabCut(pixels, labels, None, np.zeros((1, 65)), np.zeros((1, 65)), 2, cv2.GC_INIT_WITH_MASK)
    bare = solid(((labels == cv2.GC_FGD) | (labels == cv2.GC_PR_FGD)) & floor, 3)
    return blur(bare.astype(np.float32), 0.8) * floor


def traced_floor(photo: np.ndarray, traced: np.ndarray, floor: np.ndarray, slack: int, objects: np.ndarray | None = None) -> np.ndarray:
    """How much of each pixel is bare floor (0 to 1), from outlines traced by hand.

    GrabCut decides only the few pixels either side of the traced line.
    """
    traced = traced.astype(np.uint8)
    band = np.ones((2 * slack + 1, 2 * slack + 1), np.uint8)
    labels = np.where(traced == 1, cv2.GC_PR_FGD, cv2.GC_PR_BGD).astype(np.uint8)
    labels[cv2.erode(traced, band) == 1] = cv2.GC_FGD
    labels[cv2.dilate(traced, band) == 0] = cv2.GC_BGD
    if objects is not None:
        labels[objects] = cv2.GC_BGD
    pixels = cv2.cvtColor(np.clip(photo, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR)
    cv2.grabCut(pixels, labels, None, np.zeros((1, 65)), np.zeros((1, 65)), 3, cv2.GC_INIT_WITH_MASK)
    bare = ((labels == cv2.GC_FGD) | (labels == cv2.GC_PR_FGD)) & floor
    bare = cv2.morphologyEx(bare.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    if objects is not None:
        bare = cv2.medianBlur(bare, 5)  # a woven rug leaves ragged edges
    return blur(bare.astype(np.float32), 0.8) * floor


def follow_edges(photo: np.ndarray, bare: np.ndarray, floor: np.ndarray, objects: np.ndarray) -> np.ndarray:
    """Move the edge of the bare floor to where the floor's colour really ends.

    Each pixel near the edge is compared with the floor and with the furniture right beside
    it. Shadow only scales a colour, so a darker or lighter version of it still counts.
    """
    reach, dilation = 12, np.ones((25, 25), np.uint8)
    pixels, area = blur(photo, 0.7), (bare > 0.5).astype(np.uint8)

    def difference(weight: np.ndarray, sigma: float, darkest: float, lightest: float) -> np.ndarray:
        nearby = masked_blur(pixels, weight[..., None].repeat(3, 2), sigma)
        far = masked_blur(pixels, weight[..., None].repeat(3, 2), 30)
        color = np.where(blur(weight, sigma)[..., None] > 0.01, nearby, far)
        scale = np.clip((pixels * color).sum(2) / ((color**2).sum(2) + 1e-6), darkest, lightest)
        return np.sqrt(((pixels - scale[..., None] * color) ** 2).mean(2)) + 12 * np.abs(np.log(scale))

    for _ in range(2):
        inside, before = cv2.erode(area, np.ones((9, 9), np.uint8)), area.astype(bool)
        from_floor = difference(inside.astype(np.float32), 9, 0.3, 1.2)
        from_object = difference(1 - cv2.dilate(area, dilation).astype(np.float32), 8, 0.7, 1.25)
        added = grow(before, reach) & floor & ~objects & (from_floor < 0.6 * from_object) & (from_floor < 16)
        dropped = grow(~before, 5) & (from_object < 0.5 * from_floor) & (from_floor > 14)
        area = cv2.medianBlur(((before | added) & ~dropped).astype(np.uint8), 5)
        # Only what still touches the floor we started from.
        _, pieces = cv2.connectedComponents(area)
        kept = np.unique(pieces[before & (area == 1)])
        area = np.isin(pieces, kept[kept > 0]).astype(np.uint8)
    # Slightly wide, so that no fringe of the old floor's colour is left along the edge.
    return np.clip(blur(area.astype(np.float32), 1.0) * 1.5, 0, 1)


def thin_objects(lines: list[tuple[int, Outline]], share: float = 1.0) -> np.ndarray:
    """The area under the lines, or only the middle `share` of each line's width."""
    area = np.zeros((HEIGHT, WIDTH), np.uint8)
    for width, line in lines:
        points = [np.array(line, np.int32)]
        if width:
            cv2.polylines(area, points, False, 1, max(1, round(width * share)))
        else:
            cv2.fillPoly(area, points, 1)
    return area.astype(bool)


def bare_floor(style: str, photo: np.ndarray, empty: np.ndarray, floor: np.ndarray, room: Room) -> np.ndarray:
    reachable = grow(floor, room.outline_slack) if room.outline_slack else floor
    if style == EMPTY:
        return follow_edges(photo, traced_floor(photo, floor, floor, 4), reachable, np.zeros_like(floor))
    lines = room.objects.get(style, [])
    objects = thin_objects(lines)
    traced = fill(room.traced[style]) & ~objects
    bare = traced_floor(photo, traced, floor, room.slack, thin_objects(lines, 0.6))
    if room.matched:
        # Only next to the traced floor: a stray match further away is on the furniture.
        bare = np.maximum(bare, matched_floor(photo, empty, grow(traced, room.slack) & floor & ~objects))
    bare = np.maximum(bare, fill(room.gaps.get(style, [])) & ~objects)
    return follow_edges(photo, bare, reachable, thin_objects(lines, 0.6))


def to_leather(photo: np.ndarray) -> np.ndarray:
    """Re-cover the burgundy velvet in cognac leather."""
    hsv = cv2.cvtColor((photo / 255).astype(np.float32), cv2.COLOR_RGB2HSV)
    hue, saturation, value = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    velvet = ((hue > 305) | (hue < 14)) & (saturation > 0.2) & (value < 0.7)
    weight = cv2.morphologyEx(velvet.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    leather = np.stack([np.full_like(hue, 22), np.clip(saturation * 0.92, 0, 0.78), np.clip(value * 1.45, 0, 1)], 2)
    recolored = cv2.cvtColor(leather, cv2.COLOR_HSV2RGB) * 255
    return photo + (recolored - photo) * blur(weight.astype(np.float32), 1.2)[..., None]


def to_linen(photo: np.ndarray) -> np.ndarray:
    """Turn the pale blue fabrics to undyed oat."""
    coolness = np.clip((blur(photo[..., 1:].max(2) - photo[..., 0], 1.5) + 3) / 7, 0, 1)
    coolness[:530] = 0  # the wall art and the walls keep their own colour
    oat = luminance(photo)[..., None] * np.array([1.05, 1.0, 0.91], np.float32)
    return photo + (oat - photo) * coolness[..., None]


def save_patch(image: Image.Image, editable: np.ndarray, path: Path) -> None:
    patch = image.copy()
    patch.putalpha(Image.fromarray(editable.astype(np.uint8) * 255))
    patch.save(path, quality=84, method=6)


def crop_thumbnail(photo: np.ndarray, box: tuple[int, int, int, int]) -> Image.Image:
    return Image.fromarray(np.clip(photo, 0, 255).astype(np.uint8)).crop(box).resize((320, 240), Image.Resampling.LANCZOS)


def floor_light(empty: np.ndarray, floor: np.ndarray, room: Room) -> np.ndarray:
    """How brightly each spot on the floor is lit, around 1. Leaves out the old floor's own colour."""
    level = luminance(empty)
    light = np.ones_like(level)
    zones = [fill([outline]) & floor for outline in room.zones]
    rest = floor & ~np.logical_or.reduce(zones) if zones else floor
    for area in [*zones, rest]:
        measured = masked_blur(level, area.astype(np.float32), room.light_blur)
        typical = np.median(measured[area]) if zones else measured[area].mean()
        light[area] = measured[area] / typical
    # The last few pixels along the walls take the light of the floor beside them.
    margin = grow(floor, 12) & ~floor
    light[margin] = masked_blur(light, floor.astype(np.float32), 4)[margin]
    return light**room.light_contrast * room.exposure


def soften_highlights(image: np.ndarray) -> np.ndarray:
    """Ease the brightest tones towards white, so that a sunlit pale floor keeps its veins."""
    knee, top = 205.0, 250.0
    over = np.maximum(image - knee, 0)
    return np.where(image > knee, knee + (top - knee) * (1 - np.exp(-over / (top - knee))), image)


def reflection(empty: np.ndarray, floor: np.ndarray) -> np.ndarray:
    """The room upside down in the floor, column by column from where the wall meets it."""
    rows = np.arange(HEIGHT)[:, None]
    wall = np.where(floor, -1, rows)
    contact = np.maximum.accumulate(wall, axis=0)
    source = np.clip(2 * contact - rows, 0, HEIGHT - 1)
    return blur(empty, 7)[source, np.arange(WIDTH)[None, :]]


def build(room: Room) -> None:
    cv2.setNumThreads(1)  # one process per room already keeps every core busy
    output = OUTPUT / room.id
    output.mkdir(parents=True, exist_ok=True)
    empty = load(room.empty)
    photos = {style: load(name) for style, name in room.styles.items()}
    if room.id == "living-room":
        photos["leather"] = to_leather(photos["leather"])
        photos["linen"] = to_linen(photos["linen"])
    base = Image.fromarray(photos[ORIGINAL].astype(np.uint8))
    floor = fill([room.outline])

    # The furniture mask covers every spot where any of the styles has something standing.
    furniture = np.zeros_like(floor)
    for photo in photos.values():
        changed = np.abs(blur(photo, 1.5) - blur(empty, 1.5)).max(2) > 14
        changed = cv2.morphologyEx(changed.astype(np.uint8), cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
        furniture |= grow(changed.astype(bool), 12)
    editable = grow(floor, room.outline_slack + 3) | furniture if room.outline_slack else floor | furniture

    level = luminance(empty)
    light = floor_light(empty, floor, room)
    mirrored = reflection(empty, floor)
    horizon = min(y for _, y in room.outline)

    surfaces = {ORIGINAL: empty}
    for name in room.floors:
        texture, gloss = FLOORS[name]
        lit = project(texture, room) * light[..., None]
        fade = gloss * np.clip(1.6 - (np.arange(HEIGHT) - horizon) / 260, 0.25, 1.6)[:, None, None]
        surfaces[name] = soften_highlights(lit * (1 - fade * 0.5) + mirrored * fade * 0.5)

    for style, photo in photos.items():
        bare = bare_floor(style, photo, empty, floor, room)
        shade = masked_blur(luminance(photo) / np.maximum(level, 1), bare, 5)
        # The brightest floor in the photo counts as fully lit, whatever wood it was.
        shade = np.clip(shade / min(1.0, np.percentile(shade[bare > 0.5], 85)), 0.2, 1.12)[..., None] ** room.shadow_contrast
        for name, surface in surfaces.items():
            if name == ORIGINAL and style == ORIGINAL:
                continue  # the base photo itself
            image = photo + (surface * shade - photo) * bare[..., None]
            edited = Image.fromarray(np.clip(np.rint(image), 0, 255).astype(np.uint8))
            save_patch(lock_background(base, edited, editable), editable, output / f"{name}--{style}.webp")

    crop_thumbnail(empty, room.swatch).save(output / f"swatch-{ORIGINAL}.webp", quality=84, method=6)
    for style, photo in photos.items():
        crop_thumbnail(photo, room.thumbnail).save(output / f"thumb-{style}.webp", quality=80, method=6)


def build_swatches() -> None:
    folder = OUTPUT / "floors"
    folder.mkdir(parents=True, exist_ok=True)
    for name, (texture, _) in FLOORS.items():
        ys, xs = np.mgrid[0:240, 0:240] / 240 * 1.3 + 3.1
        swatch = Image.fromarray(np.clip(texture(xs, ys), 0, 255).astype(np.uint8))
        swatch.save(folder / f"{name}.webp", quality=84, method=6)


def main() -> None:
    wanted = sys.argv[1:] or [room.id for room in ROOMS]
    unknown = set(wanted) - {room.id for room in ROOMS}
    if unknown:
        sys.exit(f"No such room: {', '.join(sorted(unknown))}")
    build_swatches()
    with ProcessPoolExecutor(max_workers=6) as pool:
        list(pool.map(build, [room for room in ROOMS if room.id in wanted]))
    print(f"Built {', '.join(wanted)} in {OUTPUT}")


if __name__ == "__main__":
    main()
