"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { generateVariation, segmentRoom, visualizerFile, type SegmentedRoom } from "@/lib/api/visualizer";
import type { RoomId, VisualizerOption } from "@/lib/data/roomVisualizerData";

const MAX_PHOTO_MB = 8;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const PHOTO_ACCEPT = PHOTO_TYPES.join(",");

export interface UploadedRoom {
  photo: string;
  width: number;
  height: number;
  /** Set once the floor and furniture have been found. */
  masks: SegmentedRoom | null;
  /** Finished pictures, by `pairKey`. */
  results: Record<string, string>;
}

type Task = "segmenting" | "generating";

export const pairKey = (floorId: string, furnitureId: string) => `${floorId}--${furnitureId}`;

/** A visitor's own photo: upload, segmentation and live generation. */
export function useUploadedRoom() {
  const [room, setRoom] = useState<UploadedRoom | null>(null);
  const [task, setTask] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  const preview = useRef<string | null>(null);
  const source = useRef<File | null>(null);

  const stop = useCallback(() => {
    request.current?.abort();
    request.current = null;
    if (preview.current) URL.revokeObjectURL(preview.current);
    preview.current = null;
  }, []);

  useEffect(() => stop, [stop]);

  const run = useCallback(async (name: Task, work: (signal: AbortSignal) => Promise<void>) => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setTask(name);
    setError(null);
    try {
      await work(controller.signal);
    } catch (reason) {
      if (controller.signal.aborted) return;
      setError(reason instanceof Error ? reason.message : "Something went wrong. Please try again.");
    } finally {
      if (request.current === controller) setTask(null);
    }
  }, []);

  /** Forget the photo and cancel anything still running for it. */
  const clear = useCallback(() => {
    stop();
    source.current = null;
    setRoom(null);
    setTask(null);
    setError(null);
  }, [stop]);

  const upload = useCallback(
    async (file: File, roomType: RoomId) => {
      clear();
      if (!PHOTO_TYPES.includes(file.type)) return setError("Choose a JPEG, PNG or WebP photo.");
      if (file.size > MAX_PHOTO_MB * 1024 * 1024) return setError(`Choose a photo under ${MAX_PHOTO_MB} MB.`);

      const photo = URL.createObjectURL(file);
      const image = new Image();
      image.src = photo;
      try {
        await image.decode();
      } catch {
        URL.revokeObjectURL(photo);
        return setError("That file could not be opened as a photo.");
      }
      stop();
      preview.current = photo;
      source.current = file;
      const opened = { photo, width: image.naturalWidth, height: image.naturalHeight, masks: null, results: {} };
      setRoom(opened);
      await run("segmenting", async (signal) => {
        const masks = await segmentRoom(file, roomType, signal);
        // From here on, show the API's own copy: it is what the results are matched to.
        setRoom({ ...opened, photo: visualizerFile(masks.image_url), masks });
      });
    },
    [clear, run, stop]
  );

  /** Look at the same photo again as another kind of room, since each has its own fixed parts. */
  const changeRoomType = useCallback(
    async (roomType: RoomId) => {
      if (source.current) await upload(source.current, roomType);
    },
    [upload]
  );

  const generate = useCallback(
    async (floor: VisualizerOption, furniture: VisualizerOption) => {
      const masks = room?.masks;
      const { prompt: tile } = floor;
      const { prompt: pieces } = furniture;
      if (!masks || !tile || !pieces) return;
      await run("generating", async (signal) => {
        const made = await generateVariation(masks, { tile, furniture: pieces }, signal);
        const picture = visualizerFile(made.image_url);
        setRoom((current) =>
          current && {
            ...current,
            results: { ...current.results, [pairKey(floor.id, furniture.id)]: picture },
          }
        );
      });
    },
    [room, run]
  );

  return { room, task, error, upload, changeRoomType, generate, clear };
}
