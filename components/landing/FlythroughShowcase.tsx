"use client";

// Home page section: one large flythrough, with the rooms it moves through below it.
// Visitors pick a home, then jump between rooms.

import { useEffect, useRef, useState } from "react";
import NearImage from "@/components/ui/NearImage";
import Link from "next/link";
import { useInView } from "@/lib/hooks/useInView";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { ArrowRight, Film, Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";

interface Flythrough {
  name: string;
  /** File name in /videos, and the prefix of its room stills in /videos/stills. */
  file: string;
  length: string;
  /** Where each room starts in the video, in seconds. */
  rooms: { name: string; start: number }[];
}

const FLYTHROUGHS: Flythrough[] = [
  {
    name: "Modern farmhouse",
    file: "modern-farmhouse",
    length: "0:45",
    rooms: [
      { name: "Front", start: 0 },
      { name: "Porch", start: 10 },
      { name: "Living room", start: 18 },
      { name: "Kitchen", start: 26 },
      { name: "Rear", start: 34 },
    ],
  },
  {
    name: "Suburban ranch",
    file: "suburban-ranch",
    length: "0:45",
    rooms: [
      { name: "Backyard", start: 0 },
      { name: "Living room", start: 9 },
      { name: "Kitchen", start: 18 },
      { name: "Bedroom", start: 27 },
      { name: "Front", start: 36 },
    ],
  },
  {
    name: "Craftsman bungalow",
    file: "pnw-craftsman",
    length: "0:43",
    rooms: [
      { name: "Front", start: 0 },
      { name: "Dining room", start: 10 },
      { name: "Bedroom", start: 17.67 },
      { name: "Living room", start: 25.34 },
      { name: "Porch", start: 33 },
    ],
  },
];

const still = (tour: Flythrough, room: number) => `/videos/stills/${tour.file}-${room + 1}.webp`;

export default function FlythroughShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const near = useInView(stageRef, { once: true, margin: "400px 0px" });
  const inView = useInView(stageRef, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [tour, setTour] = useState(FLYTHROUGHS[0]);
  const [room, setRoom] = useState(0);
  const [muted, setMuted] = useState(true);
  // null until the visitor presses play or pause; then their choice wins.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduceMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // play() rejects when the browser blocks it or a pause follows at once; the still stays up.
    if (playing && inView) video.play().catch(() => {});
    else video.pause();
  }, [playing, inView, near, tour]);

  // Full screen has none of our buttons, so it gets the browser's own.
  useEffect(() => {
    const onChange = () => {
      const video = videoRef.current;
      if (video) video.controls = document.fullscreenElement === video;
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const pickTour = (next: Flythrough) => {
    setTour(next);
    setRoom(0);
  };

  const pickRoom = (index: number) => {
    setRoom(index);
    if (videoRef.current) videoRef.current.currentTime = tour.rooms[index].start + 0.05;
  };

  const goFullScreen = () => {
    // iPhones only offer full screen through this older, video-only call.
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (video?.requestFullscreen) video.requestFullscreen().catch(() => {});
    else video?.webkitEnterFullscreen?.();
  };

  const controlClass =
    "grid h-11 w-11 place-items-center rounded-full bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <section
      aria-labelledby="flythrough-heading"
      className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,3fr)_minmax(0,5fr)] lg:gap-14"
    >
      {/* ── Copy ── */}
      <div className="text-center lg:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F26522]/25 bg-[#F26522]/5 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F26522]">
          <Film className="h-3 w-3" /> 4K Flythroughs
        </span>
        <h2
          id="flythrough-heading"
          className="mt-5 text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
        >
          Turn still photos into a cinematic flythrough.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
          Out-of-town buyers shortlist before they visit. Send 8 to 12 photos, and let them walk through from anywhere.
        </p>

        <div role="group" aria-label="Example flythrough" className="mx-auto mt-8 max-w-md border-t border-gray-200 lg:mx-0">
          {FLYTHROUGHS.map((option) => {
            const active = option === tour;
            return (
              <button
                key={option.file}
                type="button"
                aria-pressed={active}
                onClick={() => pickTour(option)}
                className={`flex w-full items-center gap-3 border-b border-gray-200 py-3 text-left text-[14px] font-semibold transition-colors focus:outline-none focus-visible:text-[#F26522] ${
                  active ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Play className={`h-3 w-3 shrink-0 fill-current ${active ? "text-[#F26522]" : "text-gray-300"}`} />
                {option.name}
                <span className="ml-auto text-[13px] font-normal tabular-nums text-gray-600">{option.length}</span>
              </button>
            );
          })}
        </div>

        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2"
        >
          Request a Flythrough <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* ── The flythrough and its rooms ── */}
      <div ref={stageRef} className="min-w-0">
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-gray-900 shadow-[0_30px_60px_-35px_rgba(60,40,20,0.45)] sm:rounded-3xl">
          {near && (
            <video
              key={tour.file}
              ref={videoRef}
              src={`/videos/${tour.file}.mp4`}
              poster={still(tour, 0)}
              aria-label={`Flythrough of the ${tour.name.toLowerCase()}`}
              loop
              muted={muted}
              playsInline
              preload="metadata"
              onTimeUpdate={(event) => {
                const time = event.currentTarget.currentTime;
                setRoom(tour.rooms.findLastIndex(({ start }) => time >= start));
              }}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute bottom-3 right-3 flex gap-2 sm:bottom-5 sm:right-5">
            <button type="button" onClick={() => setChoice(!playing)} aria-label={playing ? "Pause the flythrough" : "Play the flythrough"} className={controlClass}>
              {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 translate-x-px fill-current" />}
            </button>
            <button type="button" onClick={() => setMuted(!muted)} aria-label={muted ? "Turn sound on" : "Turn sound off"} className={controlClass}>
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button type="button" onClick={goFullScreen} aria-label="Full screen" className={controlClass}>
              <Maximize className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div role="group" aria-label="Jump to a room" className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
          {tour.rooms.map(({ name }, index) => {
            const active = index === room;
            return (
              <button key={name} type="button" aria-current={active || undefined} onClick={() => pickRoom(index)} className="group outline-none">
                <span
                  className={`relative block aspect-[3/2] overflow-hidden rounded-lg outline outline-2 outline-offset-2 transition duration-300 group-focus-visible:outline-gray-900 sm:rounded-xl ${
                    active ? "outline-[#F26522]" : "opacity-70 outline-transparent group-hover:opacity-100"
                  }`}
                >
                  <NearImage src={still(tour, index)} alt="" sizes="(min-width: 640px) 170px, 80px" className="object-cover" />
                </span>
                <span className={`mt-2.5 block text-[12px] font-semibold leading-tight sm:text-[14px] ${active ? "text-gray-900" : "text-gray-600"}`}>
                  {name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
