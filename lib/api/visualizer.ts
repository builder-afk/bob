import { z } from "zod";
import type { RoomId } from "@/lib/data/roomVisualizerData";

/** Browser client for the room visualizer API, through `app/api/visualizer`. */
const BASE = "/api/visualizer";

const segmentedRoom = z.object({
  image_url: z.string(),
  floor_mask_url: z.string(),
  furniture_mask_url: z.string(),
  furniture_coverage: z.number(),
});

const variation = z.object({
  image_url: z.string(),
  furniture_applied: z.boolean(),
});

const failure = z.object({ code: z.string().optional(), detail: z.string() });

export type SegmentedRoom = z.infer<typeof segmentedRoom>;
export type Variation = z.infer<typeof variation>;

async function post<T>(action: string, schema: z.ZodType<T>, init: RequestInit): Promise<T> {
  const response = await fetch(`${BASE}/${action}`, { ...init, method: "POST" });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const error = failure.safeParse(body).data;
    if (error?.code === "api_offline" || error?.code === "provider_not_configured") {
      throw new Error("Live generation isn't switched on right now. You can still explore the sample rooms.");
    }
    throw new Error(error?.detail ?? "Something went wrong. Please try again.");
  }
  return schema.parse(body);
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
