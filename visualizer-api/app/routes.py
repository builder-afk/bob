"""HTTP endpoints."""

import asyncio
from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, Request, UploadFile

from . import pipeline
from .errors import FileTooLarge, InvalidImage
from .imaging import decode_image
from .provider import FalProvider, Provider
from .schemas import (
    GenerateVariationRequest,
    GenerateVariationResponse,
    HealthResponse,
    RoomType,
    SegmentRoomResponse,
)
from .storage import ImageStore

router = APIRouter()


def get_store(request: Request) -> ImageStore:
    return request.app.state.store


def get_provider(request: Request) -> FalProvider:
    return request.app.state.provider


Store = Annotated[ImageStore, Depends(get_store)]
Models = Annotated[Provider, Depends(get_provider)]


@router.get("/health")
async def health(provider: Annotated[FalProvider, Depends(get_provider)]) -> HealthResponse:
    return HealthResponse(status="ok", provider_configured=provider.configured)


@router.post("/api/segment-room")
async def segment_room(
    store: Store,
    provider: Models,
    image: Annotated[UploadFile | None, File(description="The room photo: JPEG, PNG or WebP.")] = None,
    image_url: Annotated[str | None, Form(description="Or a public URL of the photo.")] = None,
    room_type: Annotated[RoomType, Form(description="Decides which things count as fixed.")] = RoomType.LIVING_ROOM,
) -> SegmentRoomResponse:
    if (image is None) == (not image_url):
        raise InvalidImage("Send either an `image` file or an `image_url`, and only one of them.")
    if image is not None:
        data = await image.read(store.max_bytes + 1)
        if len(data) > store.max_bytes:
            raise FileTooLarge(f"The image is larger than {store.max_bytes // 1024**2} MB.")
        photo = await asyncio.to_thread(decode_image, data, store.max_side)
    else:
        photo = await store.load_url(image_url)

    room = await pipeline.segment_room(photo, room_type, provider, store)
    return SegmentRoomResponse(
        image_url=store.url(room.image),
        floor_mask_url=store.url(room.floor),
        furniture_mask_url=store.url(room.furniture),
        locked_background_mask_url=store.url(room.locked),
        width=room.size[0],
        height=room.size[1],
        floor_coverage=round(room.floor_coverage, 4),
        furniture_coverage=round(room.furniture_coverage, 4),
    )


@router.post("/api/generate-variation")
async def generate_variation(
    body: GenerateVariationRequest, store: Store, provider: Models
) -> GenerateVariationResponse:
    image = await store.load_url(str(body.image_url))
    floor_mask = await store.load_url(str(body.floor_mask_url))
    furniture_mask = await store.load_url(str(body.furniture_mask_url))
    if not image.size == floor_mask.size == furniture_mask.size:
        raise InvalidImage("The image and both masks must be the same size.")

    result = await pipeline.generate_variation(
        image, floor_mask, furniture_mask, body.tile_prompt, body.furniture_prompt, body.seed, provider, store
    )
    return GenerateVariationResponse(
        image_url=store.url(result.image),
        width=result.size[0],
        height=result.size[1],
        furniture_applied=result.furniture_applied,
    )
