"use client";

// Home page section: six listing photos beside the vertical reel they become.
// The reel pans across each photo in turn; picking a photo jumps to it.

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import NearImage from "@/components/ui/NearImage";
import { useInView } from "@/lib/hooks/useInView";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

interface Shot {
  room: string;
  src: string;
  /** Where the pan starts and ends: how far the photo is shifted left, in % of its width (0 to 62). */
  pan: [number, number];
}

const SHOTS: Shot[] = [
  { room: "Living room", src: "/trick/living-room-modern.webp", pan: [8, 42] },
  { room: "Kitchen", src: "/trick/kitchen-modern.webp", pan: [58, 26] },
  { room: "Dining room", src: "/trick/dining-room-modern.webp", pan: [14, 46] },
  { room: "Bedroom", src: "/trick/bedroom-8-luxury.webp", pan: [36, 4] },
  { room: "Study", src: "/trick/home-office-modern.webp", pan: [10, 44] },
  { room: "Outdoor dining", src: "/trick/outdoor-modern.webp", pan: [46, 14] },
];

const SHOT_MS = 2800;

const DETAILS = [
  { label: "Format", value: "9:16 vertical video" },
  { label: "Included", value: "Music and captions" },
  { label: "Made for", value: "Instagram, YouTube Shorts, WhatsApp" },
];

export default function PropertyShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.3 });
  const near = useInView(stageRef, { once: true, margin: "400px 0px" });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  // null until the visitor presses play or pause; then their choice wins.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduceMotion;
  // Photos download when their turn is near, not all six at once.
  const [loaded, setLoaded] = useState<number[]>([0, 1]);
  const progress = useRef(0);
  const panRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);

  const load = useCallback((...indexes: number[]) => {
    setLoaded((current) => (indexes.every((i) => current.includes(i)) ? current : [...new Set([...current, ...indexes])]));
  }, []);

  /** Moves the reel to a point in one photo. Written straight to the page, since it runs on every frame. */
  const paint = useCallback((index: number, value: number) => {
    progress.current = value;
    const [from, to] = SHOTS[index].pan;
    const photo = panRefs.current[index];
    if (photo) photo.style.transform = `translateX(-${from + (to - from) * value}%)`;
    if (barRef.current) barRef.current.style.transform = `scaleX(${value})`;
  }, []);

  const show = useCallback(
    (index: number) => {
      paint(index, 0);
      setCurrent(index);
      load(index, (index + 1) % SHOTS.length);
    },
    [paint, load],
  );

  useEffect(() => {
    if (!playing || !inView) return;
    let last: number | null = null;
    let frame = requestAnimationFrame(function tick(now) {
      // A tab that was in the background reports one huge step.
      const next = progress.current + Math.min(now - (last ?? now), 100) / SHOT_MS;
      last = now;
      if (next >= 1) return show((current + 1) % SHOTS.length);
      paint(current, next);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, inView, current, paint, show]);

  return (
    <section aria-labelledby="property-showcase-heading" className="relative py-20 sm:py-24">
      {/* Drafting grid behind the photos and the reel, as in the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-[0.05] lg:w-2/3"
        style={{
          backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(closest-side, #000 45%, transparent)",
        }}
      />

      <div className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        {/* ── Copy ── */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F26522]/25 bg-[#F26522]/5 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F26522]">
            <Play className="h-3 w-3 fill-current" /> Property Showcase
          </span>
          <h2
            id="property-showcase-heading"
            className="mt-5 text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
          >
            Turn listing photos into a <span className="whitespace-nowrap">scroll-stopping</span> reel.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
            Choose the photos you already have. They come back as one vertical walkthrough, ready to post.
          </p>

          <dl className="mx-auto mt-8 max-w-md border-t border-gray-200 text-left lg:mx-0">
            {DETAILS.map(({ label, value }) => (
              <div key={label} className="flex items-baseline gap-4 border-b border-gray-200 py-3">
                <dt className="w-20 shrink-0 text-[13px] text-gray-600">{label}</dt>
                <dd className="text-[14px] font-semibold text-gray-900">{value}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2"
          >
            Request a Showcase <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* ── Photos and the reel they become ── */}
        <div
          ref={stageRef}
          className="flex flex-col-reverse items-center justify-center gap-5 sm:h-[560px] sm:flex-row sm:items-stretch sm:gap-8"
        >
          <ul className="grid w-full max-w-sm grid-cols-6 gap-2 sm:min-w-0 sm:flex-1 sm:grid-cols-2 sm:grid-rows-3 sm:gap-3 lg:max-w-none">
            {SHOTS.map((shot, index) => {
              const active = index === current;
              return (
                <li key={shot.src} className="aspect-square sm:aspect-auto">
                  <button
                    type="button"
                    onClick={() => show(index)}
                    onPointerEnter={() => load(index)}
                    onFocus={() => load(index)}
                    aria-label={`Show the ${shot.room.toLowerCase()} in the reel`}
                    aria-current={active || undefined}
                    className={`relative block h-full w-full overflow-hidden rounded-lg outline outline-2 outline-offset-2 transition duration-300 focus-visible:outline-gray-900 sm:rounded-xl ${
                      active ? "outline-[#F26522]" : "opacity-70 outline-transparent hover:opacity-100"
                    }`}
                  >
                    <NearImage src={shot.src} alt="" sizes="(min-width: 640px) 260px, 100px" className="object-cover" />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative aspect-[9/16] h-[480px] shrink-0 rounded-[2.4rem] border border-gray-900/25 bg-white p-2 shadow-[0_30px_60px_-35px_rgba(60,40,20,0.45)] sm:h-full">
            <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-gray-900">
              {SHOTS.map((shot, index) => (
                // It pans while active, then stays put underneath until the next one has faded in.
                <div
                  key={shot.src}
                  aria-hidden={index !== current}
                  className={`absolute inset-0 transition-opacity ${index === current ? "z-10 opacity-100 duration-500" : "opacity-0 delay-500 duration-0"}`}
                >
                  <div
                    ref={(element) => {
                      panRefs.current[index] = element;
                    }}
                    className="absolute inset-y-0 left-0 aspect-[3/2]"
                    style={{ transform: `translateX(-${shot.pan[0]}%)` }}
                  >
                    {near && loaded.includes(index) && (
                      <Image src={shot.src} alt={`${shot.room} in the reel`} fill loading="eager" fetchPriority="low" sizes="(min-width: 640px) 800px, 700px" className="object-cover" />
                    )}
                  </div>
                </div>
              ))}
              <div className="absolute inset-0 z-20 bg-[linear-gradient(rgb(0_0_0/0.35),transparent_16%,transparent_68%,rgb(0_0_0/0.6))]" />

              <div className="absolute inset-x-5 top-5 z-20 flex gap-1" aria-hidden>
                {SHOTS.map((shot, index) => (
                  <span key={shot.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/40">
                    {index < current && <span className="block h-full bg-white" />}
                    {index === current && <span ref={barRef} className="block h-full origin-left scale-x-0 bg-white" />}
                  </span>
                ))}
              </div>

              <div className="absolute inset-x-5 bottom-5 z-20 flex items-end justify-between gap-3 text-white">
                <p className="font-heading text-[26px] italic leading-none">{SHOTS[current].room}</p>
                <button
                  type="button"
                  onClick={() => setChoice(!playing)}
                  aria-label={playing ? "Pause the reel" : "Play the reel"}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur-md transition-colors hover:bg-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 translate-x-px fill-current" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
