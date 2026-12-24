"use client";

// Home page section: the professionals as a list that is quick to compare,
// best rated first. Each row opens a profile; /builders has the full search.

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import { useBuilderStore, type ProfessionalCategory } from "@/store/useBuilderStore";

const FILTERS: { label: string; category: ProfessionalCategory | "All" }[] = [
  { label: "All", category: "All" },
  { label: "Builders", category: "Builder" },
  { label: "Architects", category: "Architect" },
  { label: "Interiors", category: "Interior Designer" },
  { label: "Landscape", category: "Landscape Architect" },
  { label: "Engineers", category: "Structural Engineer" },
  { label: "Suppliers", category: "Supplier" },
];

const SHOWN = 6;

export default function IndustryDirectory() {
  const getByCategory = useBuilderStore((s) => s.getByCategory);
  const [category, setCategory] = useState<ProfessionalCategory | "All">("All");

  const professionals = useMemo(
    () =>
      getByCategory(category)
        .filter((p) => p.verified)
        .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount),
    [getByCategory, category],
  );

  return (
    <section id="professionals" aria-labelledby="directory-heading" className="py-20 sm:py-24">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="directory-heading" className="font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Verified industry directory.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
            Builders, designers, engineers and suppliers, best rated first.
          </p>
        </div>
        <div role="group" aria-label="Profession" className="flex flex-wrap gap-x-6 gap-y-1">
          {FILTERS.map((option) => {
            const active = option.category === category;
            return (
              <button
                key={option.category}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(option.category)}
                className={`border-b-2 py-2.5 text-[14px] font-semibold transition-colors ${
                  active ? "border-[#F26522] text-gray-900" : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-10 border-t border-gray-200">
        {professionals.slice(0, SHOWN).map((person) => (
          <li key={person.id} className="border-b border-gray-200">
            <Link
              href={`/builders/${person.id}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1.5 py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_7rem_7rem_1.25rem]"
            >
              <span className="min-w-0">
                <span className="flex items-center gap-2">
                  <span className="text-balance font-heading text-[23px] italic leading-tight text-gray-900 transition-colors group-hover:text-[#C2410C] sm:text-[27px]">
                    {person.name}
                  </span>
                  <BadgeCheck className="h-4 w-4 shrink-0 text-[#F26522]" aria-label="Verified" />
                </span>
                <span className="mt-0.5 block truncate text-[14px] text-gray-600">{person.company}</span>
              </span>

              {/* On phones these two share the second line; the price moves up beside the name. */}
              <span className="order-3 text-[14px] text-gray-600 md:order-none">
                <span className="font-semibold text-gray-900">{person.category}</span>
                <span className="md:block">
                  <span className="md:hidden"> in </span>
                  {person.location.replace(", India", "")}
                </span>
              </span>
              <span className="order-4 flex items-center justify-end gap-1.5 text-[14px] tabular-nums text-gray-600 md:order-none md:justify-start">
                <Star className="h-3.5 w-3.5 fill-[#F26522] text-[#F26522]" aria-hidden />
                <span className="font-semibold text-gray-900">
                  <span className="sr-only">Rated </span>
                  {person.rating.toFixed(1)}
                </span>
                <span>
                  ({person.reviewCount}
                  <span className="sr-only"> reviews</span>)
                </span>
              </span>
              <span className="order-2 text-right text-[14px] text-gray-600 md:order-none">
                From <span className="font-semibold text-gray-900">{person.startingPrice}</span>
              </span>
              <ArrowRight className="hidden h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#F26522] md:block" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center">
        <Link
          href="/builders"
          className="inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
        >
          Search the full directory <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
