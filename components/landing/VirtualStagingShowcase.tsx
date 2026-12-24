"use client";

// Home page section: one empty living room, before and after virtual staging.
// Visitors drag the divider and switch the furniture style.

import { useRef, useState } from "react";
import NearImage from "@/components/ui/NearImage";
import Link from "next/link";
import { ArrowRight, Wand2 } from "lucide-react";
import { useInView } from "@/lib/hooks/useInView";
import RoomViewport from "@/components/virtual-staging/room-visualizer/RoomViewport";

const EMPTY_ROOM = "/trick/living-room-empty.webp";

const STYLES = [
  { name: "Luxury", src: "/trick/living-room-luxury.webp" },
  { name: "Scandinavian", src: "/trick/living-room-scandinavian.webp" },
  { name: "Mid-century", src: "/trick/living-room-midcentury.webp" },
  { name: "Coastal", src: "/trick/living-room-coastal.webp" },
];

export default function VirtualStagingShowcase() {
  const [style, setStyle] = useState(STYLES[0]);
  const stageRef = useRef<HTMLDivElement>(null);
  // The full-size photos load only once the visitor is close to them.
  const near = useInView(stageRef, { once: true, margin: "400px 0px" });

  return (
    <section
      aria-labelledby="virtual-staging-heading"
      className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-14"
    >
      {/* ── Copy ── */}
      <div className="text-center lg:order-last lg:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F26522]/25 bg-[#F26522]/5 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F26522]">
          <Wand2 className="h-3 w-3" /> Virtual Staging
        </span>
        <h2
          id="virtual-staging-heading"
          className="mt-5 text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
        >
          Sell vacant units without physical staging costs.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
          Furnishing a model apartment costs ₹2,50,000+ and takes 3 weeks. Send photos of the empty rooms instead, and get
          them back fully furnished in 24 hours.
        </p>
        <Link
          href="/virtual-staging"
          className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2"
        >
          Explore Virtual Staging <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* ── One room, before and after ── */}
      <div ref={stageRef} className="min-w-0">
        {near ? (
          <RoomViewport
            photo={EMPTY_ROOM}
            variation={style.src}
            width={3}
            height={2}
            description={`The same living room staged in ${style.name.toLowerCase()} style`}
            mode="compare"
            busy={null}
          />
        ) : (
          <div className="aspect-[3/2] rounded-2xl bg-slate-200 sm:rounded-3xl" />
        )}

        <div role="group" aria-label="Furniture style" className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
          {STYLES.map((option) => {
            const active = option === style;
            return (
              <button key={option.name} type="button" aria-pressed={active} onClick={() => setStyle(option)} className="group outline-none">
                <span
                  className={`relative block aspect-[3/2] overflow-hidden rounded-lg outline outline-2 outline-offset-2 transition duration-300 group-focus-visible:outline-gray-900 sm:rounded-xl ${
                    active ? "outline-[#F26522]" : "opacity-70 outline-transparent group-hover:opacity-100"
                  }`}
                >
                  <NearImage src={option.src} alt="" sizes="(min-width: 640px) 200px, 100px" className="object-cover" />
                </span>
                <span className={`mt-2.5 block text-[12px] font-semibold sm:text-[14px] ${active ? "text-gray-900" : "text-gray-600"}`}>
                  {option.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
