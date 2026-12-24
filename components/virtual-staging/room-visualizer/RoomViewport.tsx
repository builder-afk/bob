"use client";

import { useEffect, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { sizedPhoto } from "@/lib/sizedPhoto";
import { useSliderDrag } from "@/components/ui/ImageComparisonSlider/useSliderDrag";

export type ViewMode = "after" | "before" | "compare";

interface RoomViewportProps {
  /** The original photo. Always the bottom layer, so see-through variations show it. */
  photo: string;
  /** The picture to show. May be the photo itself. */
  variation: string;
  /** Optional transparent furniture overlays stacked in depth order above the floor layer. */
  overlayLayers?: string[];
  width: number;
  height: number;
  description: string;
  mode: ViewMode;
  /** What is being worked on. Shows the loading skeleton. */
  busy: string | null;
  /** How wide the frame is drawn, to download photos no larger than needed. */
  sizes?: string;
}

const LAYER = "absolute inset-0 h-full w-full select-none pointer-events-none";

/**
 * A fixed-ratio frame in which every picture is stacked on the same pixels.
 * Mount it with a `key` per room, so one room never fades into another.
 */
export default function RoomViewport({
  photo,
  variation,
  overlayLayers = [],
  width,
  height,
  description,
  mode,
  busy,
  sizes = "(min-width: 1024px) 1000px, 92vw",
}: RoomViewportProps) {
  // Oldest first. A new picture fades in over the last one, which stays fully
  // opaque underneath until the fade is done, so the room never dips or flashes.
  const [layers, setLayers] = useState([variation]);
  const [failed, setFailed] = useState<string | null>(null);
  const {
    containerRef,
    position,
    isDragging,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
  } = useSliderDrag({ initialPosition: 50 });

  useEffect(() => {
    let current = true;
    const image = new Image();
    const { src, srcSet = "", sizes: imageSizes = "" } = sizedPhoto(variation, sizes);
    image.sizes = imageSizes;
    image.srcset = srcSet;
    image.src = src;
    image
      .decode()
      .then(() => {
        if (!current) return;
        setFailed(null);
        setLayers((shown) => [...shown.filter((src) => src !== variation), variation].slice(-3));
      })
      .catch(() => current && setFailed(variation));
    return () => {
      current = false;
    };
  }, [variation, sizes]);

  const loading = layers.at(-1) !== variation && failed !== variation;
  const comparing = mode === "compare" && !busy;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ aspectRatio: `${width} / ${height}` }}
      className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-200 shadow-xl"
      aria-busy={loading || busy !== null}
    >
      {/* eslint-disable @next/next/no-img-element -- sizedPhoto() gives every layer the
          same size, or locked pixels would not line up */}
      <img {...sizedPhoto(photo, sizes)} alt="" fetchPriority="high" className={LAYER} />
      {layers.map((src, index) => (
        <img
          key={src}
          {...sizedPhoto(src, sizes)}
          alt={index === layers.length - 1 && overlayLayers.length === 0 ? description : ""}
          onAnimationEnd={() => setLayers((shown) => (shown.at(-1) === src ? [src] : shown))}
          className={`${LAYER} ${index > 0 ? "animate-[layer-fade_700ms_ease-in-out] motion-reduce:animate-none" : ""}`}
        />
      ))}
      {overlayLayers.map((src, index) => (
        <img
          key={src}
          {...sizedPhoto(src, sizes)}
          alt={index === overlayLayers.length - 1 ? description : ""}
          className={`${LAYER} animate-[layer-fade_350ms_ease-in-out] motion-reduce:animate-none`}
        />
      ))}
      <img
        {...sizedPhoto(photo, sizes)}
        alt={mode === "before" ? "The room as photographed" : ""}
        className={`${LAYER} transition-opacity duration-500 motion-reduce:transition-none ${
          mode === "after" ? "opacity-0" : "opacity-100"
        }`}
        style={{ clipPath: comparing ? `inset(0 ${100 - position}% 0 0)` : undefined }}
      />
      {/* eslint-enable @next/next/no-img-element */}

      {comparing && (
        <>
          <Tag side="left">Before</Tag>
          <Tag side="right">After</Tag>
          {/* Only this strip takes the drag, so a phone can still scroll past the picture. */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Before and after divider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onPointerDown={handlePointerDown}
            onKeyDown={handleKeyDown}
            style={{ left: `${position}%` }}
            className="group absolute inset-y-0 w-14 -translate-x-1/2 cursor-ew-resize touch-none outline-none"
          >
            <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)]" />
            <div
              className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-colors group-focus-visible:ring-4 group-focus-visible:ring-[#F26522]/50 ${
                isDragging ? "text-[#F26522]" : "text-[#50372b]"
              }`}
            >
              <ChevronsLeftRight className="h-5 w-5" />
            </div>
          </div>
        </>
      )}
      {mode === "before" && !busy && <Tag side="left">Before</Tag>}

      {busy ? (
        <div role="status" className="absolute inset-0 flex items-center justify-center">
          <div className="skeleton absolute inset-0 rounded-none opacity-70" />
          <p className="relative mx-6 max-w-sm rounded-2xl bg-[#2c1b12]/85 px-5 py-4 text-center text-[15px] leading-snug text-white">
            {busy}
          </p>
        </div>
      ) : (
        loading && (
          <div className="skeleton absolute inset-x-0 top-0 h-1.5 rounded-none animate-[skeleton-shimmer_1s_linear_infinite]" />
        )
      )}
      {failed === variation && (
        <p role="alert" className="absolute inset-x-4 bottom-4 rounded-xl bg-[#2c1b12]/85 px-4 py-3 text-[15px] text-white">
          This picture could not be loaded. Check your connection and choose it again.
        </p>
      )}
    </div>
  );
}

function Tag({ side, children }: { side: "left" | "right"; children: string }) {
  return (
    <span
      className={`pointer-events-none absolute top-3 rounded-full bg-[#2c1b12]/75 px-3 py-1 font-mono text-[12px] uppercase tracking-widest text-white sm:top-5 ${
        side === "left" ? "left-3 sm:left-5" : "right-3 sm:right-5"
      }`}
    >
      {children}
    </span>
  );
}
