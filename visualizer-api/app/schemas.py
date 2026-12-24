"""Request and response bodies."""

from enum import StrEnum
from typing import Annotated

from pydantic import BaseModel, Field, HttpUrl, StringConstraints

Prompt = Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=500)]


class RoomType(StrEnum):
    LIVING_ROOM = "living-room"
    BEDROOM = "bedroom"
    KITCHEN = "kitchen"
    DINING_ROOM = "dining-room"
    HOME_OFFICE = "home-office"
    PATIO = "patio"
    TERRACE = "terrace"
    GARDEN = "garden"


class SegmentRoomResponse(BaseModel):
    image_url: str = Field(description="The stored original. Send this one to /api/generate-variation.")
    floor_mask_url: str
    furniture_mask_url: str
    locked_background_mask_url: str
    width: int
    height: int
    floor_coverage: float = Field(description="Share of the image, 0 to 1.")
    furniture_coverage: float = Field(description="Share of the image, 0 to 1. 0 means no furniture was found.")


class GenerateVariationRequest(BaseModel):
    image_url: HttpUrl
    floor_mask_url: HttpUrl
    furniture_mask_url: HttpUrl
    tile_prompt: Prompt
    furniture_prompt: Prompt
    seed: int = Field(default=7, ge=0, le=2**31 - 1)


class GenerateVariationResponse(BaseModel):
    image_url: str
    width: int
    height: int
    furniture_applied: bool = Field(description="False when the furniture mask was empty, so only the floor changed.")


class HealthResponse(BaseModel):
    status: str
    provider_configured: bool
