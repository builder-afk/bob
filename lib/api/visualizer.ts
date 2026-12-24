import type { RoomId } from "@/lib/data/roomVisualizerData";

/** Browser client for the room visualizer API, through `app/api/visualizer`. */
const BASE = "/api/visualizer";

export interface SegmentedRoom {
  image_url: string;
  floor_mask_url: string;
  furniture_mask_url: string;
  furniture_coverage: number;
}

export interface Variation {
  image_url: string;
  furniture_applied: boolean;
}

/** The type each field must have. Checked by hand, to keep a 90 KB schema library out of the page. */
type Shape<T> = { [K in keyof T]: T[K] extends string ? "string" : T[K] extends number ? "number" : "boolean" };

const segmentedRoom: Shape<SegmentedRoom> = {
  image_url: "string",
  floor_mask_url: "string",
  furniture_mask_url: "string",
  furniture_coverage: "number",
};

const variation: Shape<Variation> = { image_url: "string", furniture_applied: "boolean" };

function matches<T>(body: unknown, shape: Shape<T>): body is T {
  return (
    typeof body === "object" &&
    body !== null &&
    Object.entries(shape).every(([key, type]) => typeof (body as Record<string, unknown>)[key] === type)
  );
}

async function post<T>(action: string, shape: Shape<T>, init: RequestInit): Promise<T> {
  const response = await fetch(`${BASE}/${action}`, { ...init, method: "POST" });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const error = matches<{ detail: string }>(body, { detail: "string" }) ? (body as { detail: string; code?: unknown }) : null;
    if (error?.code === "api_offline" || error?.code === "provider_not_configured") {
      throw new Error("Live generation isn't switched on right now. You can still explore the sample rooms.");
    }
    throw new Error(error?.detail ?? "Something went wrong. Please try again.");
  }
  if (!matches(body, shape)) throw new Error("Something went wrong. Please try again.");
  return body;
}

export function segmentRoom(photo: File, roomType: RoomId, signal: AbortSignal): Promise<SegmentedRoom> {
  const body = new FormData();
  body.set("image", photo);
  body.set("room_type", roomType);
  return post("segment-room", segmentedRoom, { body, signal });
}

export function generateVariation(
  room: SegmentedRoom,
  prompts: { tile: string; furniture: string },
  signal: AbortSignal
): Promise<Variation> {
  return post("generate-variation", variation, {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      image_url: room.image_url,
      floor_mask_url: room.floor_mask_url,
      furniture_mask_url: room.furniture_mask_url,
      tile_prompt: prompts.tile,
      furniture_prompt: prompts.furniture,
    }),
    signal,
  });
}

/** The API's own file address, as the browser can reach it. */
export function visualizerFile(url: string): string {
  return BASE + new URL(url).pathname;
}
