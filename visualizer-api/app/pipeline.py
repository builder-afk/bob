"""The two endpoints' work, step by step. See docs/room-visualizer.md for the diagram."""

import asyncio
from dataclasses import dataclass

import numpy as np
from PIL import Image

from . import imaging
from .errors import NoFloorFound
from .provider import Provider
from .schemas import RoomType
from .storage import ImageStore

FLOOR_PROMPT = "floor"
FURNITURE_PROMPTS = ["all furniture", "rug or carpet", "lamps, potted plants and table decor"]
# What to look for instead, in rooms where the usual words would find the wrong things.
FLOOR_PROMPT_IN = {
    RoomType.PATIO: "floor, deck or paving",
    RoomType.TERRACE: "floor, terrace paving or decking",
    RoomType.GARDEN: "patio paving, stone floor or garden decking",
}
FURNITURE_PROMPTS_IN = {
    # "All furniture" would also find the fitted cabinets and the island, which must stay.
    RoomType.KITCHEN: ["bar stools, chairs, dining tables and sofas", "rug or carpet"],
    RoomType.PATIO: ["outdoor furniture, chairs, tables and barbecue grill", "outdoor rug", "potted plants"],
    RoomType.TERRACE: ["outdoor furniture, lounge sofas, chairs, dining tables, egg chairs and bar counters", "outdoor rug", "potted plants"],
    RoomType.GARDEN: ["outdoor furniture, patio chairs, tables, fire pit, garden swings and sun loungers", "potted plants"],
}
MIN_FLOOR_COVERAGE = 0.02

FLOOR_TEMPLATE = (
    "Professional interior photograph of a completely empty, unfurnished room. The whole floor is covered "
    "in {tile}, laid flat, joints running straight to the room's vanishing point and getting smaller with "
    "distance. Plain walls and skirting continue behind. The same soft window light falls across the floor. "
    "Sharp, photorealistic."
)
FLOOR_AVOID = "furniture, sofa, chair, table, rug, carpet, plant, people, text, warped or curved tile lines"
FURNITURE_TEMPLATE = (
    "Professional interior photograph. {furniture}, true to the scale and perspective of the room, standing "
    "firmly on the existing floor with soft, realistic contact shadows beneath every leg and base. Lit by the "
    "same window, with the same light direction and colour temperature as the room. The floor around it is "
    "unchanged. Sharp, photorealistic."
)


@dataclass(frozen=True)
class SegmentedRoom:
    image: str
    floor: str
    furniture: str
    locked: str
    size: tuple[int, int]
    floor_coverage: float
    furniture_coverage: float


@dataclass(frozen=True)
class Variation:
    image: str
    size: tuple[int, int]
    furniture_applied: bool


async def segment_room(
    image: Image.Image, room_type: RoomType, provider: Provider, store: ImageStore
) -> SegmentedRoom:
    small = image.resize(imaging.work_size(image.size), Image.Resampling.LANCZOS)
    prompts = [FLOOR_PROMPT_IN.get(room_type, FLOOR_PROMPT), *FURNITURE_PROMPTS_IN.get(room_type, FURNITURE_PROMPTS)]
    floor_raw, *furniture_raw = await provider.segment(small, prompts)

    def build_masks() -> tuple[np.ndarray, np.ndarray]:
        furniture = np.any([imaging.to_mask(mask, image.size) for mask in furniture_raw], axis=0)
        return imaging.split_room(imaging.to_mask(floor_raw, image.size), furniture)

    floor, furniture = await asyncio.to_thread(build_masks)
    if floor.mean() < MIN_FLOOR_COVERAGE:
        raise NoFloorFound("No floor was found in this photo. Use one that shows more of the floor.")

    names = await asyncio.gather(
        store.save(image),
        store.save(imaging.mask_image(floor)),
        store.save(imaging.mask_image(furniture)),
        store.save(imaging.mask_image(~(floor | furniture))),
    )
    return SegmentedRoom(*names, image.size, float(floor.mean()), float(furniture.mean()))


async def generate_variation(
    image: Image.Image,
    floor_mask: Image.Image,
    furniture_mask: Image.Image,
    tile_prompt: str,
    furniture_prompt: str,
    seed: int,
    provider: Provider,
    store: ImageStore,
) -> Variation:
    floor = imaging.to_mask(floor_mask, image.size)
    furniture = imaging.to_mask(furniture_mask, image.size)
    if floor.mean() < MIN_FLOOR_COVERAGE:
        raise NoFloorFound("The floor mask is empty or too small.")
    has_furniture = bool(furniture.any())

    room = store.key(image.tobytes(), str(image.size), floor.tobytes(), furniture.tobytes())
    pass_one = store.key("pass-1", room, tile_prompt, str(seed))
    pass_two = store.key("pass-2", pass_one, furniture_prompt) if has_furniture else pass_one
    if (done := await store.find(pass_two)) is not None:
        return Variation(pass_two, done.size, has_furniture)

    size = imaging.work_size(image.size)

    # Pass 1: empty the room and lay the new floor. Kept, so trying other furniture
    # on the same floor only pays for pass 2.
    emptied = await store.find(pass_one)
    if emptied is None:
        depth = await _empty_depth(image, floor_mask, furniture_mask, size, room, provider, store)
        painted = await provider.inpaint_floor(
            image.resize(size, Image.Resampling.LANCZOS),
            imaging.mask_image(imaging.to_mask(imaging.mask_image(floor | furniture), size)),
            depth,
            FLOOR_TEMPLATE.format(tile=tile_prompt),
            FLOOR_AVOID,
            seed,
        )
        emptied = await asyncio.to_thread(imaging.lock_background, image, painted, floor | furniture)
        await store.save(emptied, pass_one)
    if not has_furniture:
        return Variation(pass_one, image.size, False)

    # Pass 2: furnish it. Outside this zone the pass 1 floor is kept as it is.
    zone = imaging.furniture_zone(floor, furniture)
    furnished = await provider.inpaint_furniture(
        emptied.resize(size, Image.Resampling.LANCZOS),
        imaging.mask_image(imaging.to_mask(imaging.mask_image(zone), size)),
        FURNITURE_TEMPLATE.format(furniture=furniture_prompt),
        seed,
    )

    def finish() -> Image.Image:
        combined = imaging.lock_background(emptied, furnished, zone)
        # The background lock itself: original pixels wherever neither mask allows a change.
        editable = (floor | furniture)[..., None]
        return Image.fromarray(np.where(editable, np.asarray(combined), np.asarray(image)))

    await store.save(await asyncio.to_thread(finish), pass_two)
    return Variation(pass_two, image.size, True)


async def _empty_depth(
    image: Image.Image,
    floor_mask: Image.Image,
    furniture_mask: Image.Image,
    size: tuple[int, int],
    room: str,
    provider: Provider,
    store: ImageStore,
) -> Image.Image:
    """The room's depth map with its furniture taken out, computed once per room."""
    name = store.key("depth", room)
    if (cached := await store.find(name)) is not None:
        return cached
    raw = await provider.depth(image.resize(size, Image.Resampling.LANCZOS))
    depth = await asyncio.to_thread(
        imaging.empty_room_depth,
        raw.resize(size, Image.Resampling.BILINEAR),
        imaging.to_mask(floor_mask, size),
        imaging.to_mask(furniture_mask, size),
    )
    depth = depth.convert("RGB")
    await store.save(depth, name)
    return depth
