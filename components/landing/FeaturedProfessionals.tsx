"use client";

// Home page section: a swipeable row of featured professionals, each with one finished project.

import { useMemo, useRef, useState } from "react";
import NearImage from "@/components/ui/NearImage";
import Link from "next/link";
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useBuilderStore } from "@/store/useBuilderStore";

export default function FeaturedProfessionals() {
  const getFeaturedBuilders = useBuilderStore((s) => s.getFeaturedBuilders);
  const featured = useMemo(() => getFeaturedBuilders(), [getFeaturedBuilders]);
  const rowRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState<"start" | "end" | null>("start");

  const updateEdge = () => {
    const row = rowRef.current;
    if (!row) return;
    if (row.scrollLeft < 8) setEdge("start");
    else if (row.scrollLeft + row.clientWidth > row.scrollWidth - 8) setEdge("end");
    else setEdge(null);
  };

  const step = (direction: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.firstElementChild;
    if (!row || !card) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * card.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const arrowClass =
    "grid h-11 w-11 place-items-center rounded-full border border-gray-300 text-gray-900 transition-colors hover:border-gray-900 disabled:cursor-default disabled:border-gray-200 disabled:text-gray-300";

  return (
    <section aria-labelledby="featured-heading" className="py-20 sm:py-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 id="featured-heading" className="font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Featured professionals.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
            Vetted partners across design, construction and supply.
          </p>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" onClick={() => step(-1)} disabled={edge === "start"} aria-label="Previous professionals" className={arrowClass}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => step(1)} disabled={edge === "end"} aria-label="More professionals" className={arrowClass}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* The padding keeps the orange outline from being clipped by the scrolling row; `relative`
          keeps the screen-reader text inside it, which would otherwise widen the page. */}
      <ul
        ref={rowRef}
        onScroll={updateEdge}
        className="relative -mx-2 mt-8 flex snap-x snap-mandatory scroll-px-2 gap-5 overflow-x-auto p-2 [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {featured.map((person) => (
          <li key={person.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]">
            <Link href={`/builders/${person.id}`} className="group block rounded-2xl">
              <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-gray-200 outline outline-2 outline-offset-2 outline-transparent transition-[outline-color] duration-300 group-hover:outline-[#F26522]">
                <NearImage
                  src={person.coverImage}
                  alt={`House from ${person.name}'s portfolio`}
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 46vw, 82vw"
                  className="object-cover"
                />
              </span>
              <span className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-heading text-[23px] italic leading-tight text-gray-900 sm:text-[27px]">
                  {person.name}
                  {person.verified && <BadgeCheck className="ml-2 inline h-4 w-4 text-[#F26522]" aria-label="Verified" />}
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-[14px] font-semibold tabular-nums text-gray-900">
                  <Star className="h-3.5 w-3.5 fill-[#F26522] text-[#F26522]" aria-hidden />
                  <span className="sr-only">Rated</span>
                  {person.rating.toFixed(1)}
                </span>
              </span>
              <span className="mt-1.5 block text-[14px] text-gray-600">
                {person.category} in {person.location.replace(", India", "")}, {person.experience}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
