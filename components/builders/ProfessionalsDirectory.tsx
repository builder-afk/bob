"use client";

// The full directory: search, filters and sorting, with up to three professionals compared side by side.

import { useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Search, Star, X } from "lucide-react";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { useBuilderStore, type Builder, type ProfessionalCategory } from "@/store/useBuilderStore";

const PROFESSIONS: { label: string; category: ProfessionalCategory | "All" }[] = [
  { label: "All", category: "All" },
  { label: "Builders", category: "Builder" },
  { label: "Architects", category: "Architect" },
  { label: "Interiors", category: "Interior Designer" },
  { label: "Landscape", category: "Landscape Architect" },
  { label: "Engineers", category: "Structural Engineer" },
  { label: "Suppliers", category: "Supplier" },
];

/** Starting prices in lakhs: from `min`, up to but not including `max`. */
const PRICES = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "Under ₹15L", min: 0, max: 15 },
  { label: "₹15L to ₹40L", min: 15, max: 40 },
  { label: "₹40L to ₹1Cr", min: 40, max: 100 },
  { label: "₹1Cr and above", min: 100, max: Infinity },
];

const YEARS = [0, 10, 15, 20];
const MAX_COMPARED = 3;

const lakhs = (person: Builder) => parseFloat(person.startingPrice.replace("₹", "")) * (person.startingPrice.endsWith("Cr") ? 100 : 1);
const years = (person: Builder) => parseInt(person.experience, 10);
const city = (person: Builder) => person.location.replace(", India", "");

const SORTS: { label: string; compare: (a: Builder, b: Builder) => number }[] = [
  { label: "Best rated", compare: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount },
  { label: "Most experienced", compare: (a, b) => years(b) - years(a) },
  { label: "Lowest starting price", compare: (a, b) => lakhs(a) - lakhs(b) },
  { label: "Highest starting price", compare: (a, b) => lakhs(b) - lakhs(a) },
];

const COMPARED: { label: string; value: (person: Builder) => ReactNode }[] = [
  { label: "Profession", value: (p) => p.category },
  { label: "City", value: city },
  { label: "Rating", value: (p) => `${p.rating.toFixed(1)} from ${p.reviewCount} reviews` },
  { label: "Experience", value: (p) => p.experience },
  { label: "Projects", value: (p) => p.completedProjects },
  { label: "Starting price", value: (p) => p.startingPrice },
  { label: "Per sq ft", value: (p) => p.avgPricePerSqft },
  { label: "Specialises in", value: (p) => p.specializations.join(", ") },
];

const NO_FILTERS = { query: "", category: "All" as ProfessionalCategory | "All", place: "", price: 0, minYears: 0 };

const fieldClass =
  "h-12 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-[14px] text-gray-900 transition-colors hover:border-gray-400 focus:border-[#F26522]";

export default function ProfessionalsDirectory() {
  const people = useBuilderStore((s) => s.builders);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [sort, setSort] = useState(0);
  const [compared, setCompared] = useState<string[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const cities = useMemo(() => [...new Set(people.map(city))].sort(), [people]);
  const search = useDebouncedValue(filters.query);
  const results = useMemo(() => {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    const price = PRICES[filters.price];
    return people
      .filter((p) => {
        const text = [p.name, p.company, p.category, p.tagline, p.location, ...p.specializations].join(" ").toLowerCase();
        return (
          (filters.category === "All" || p.category === filters.category) &&
          (!filters.place || city(p) === filters.place) &&
          lakhs(p) >= price.min &&
          lakhs(p) < price.max &&
          years(p) >= filters.minYears &&
          words.every((word) => text.includes(word))
        );
      })
      .sort(SORTS[sort].compare);
  }, [people, filters.category, filters.place, filters.price, filters.minYears, search, sort]);

  const update = (change: Partial<typeof NO_FILTERS>) => setFilters((current) => ({ ...current, ...change }));
  const filtered = JSON.stringify(filters) !== JSON.stringify(NO_FILTERS);
  const selected = compared.flatMap((id) => people.find((p) => p.id === id) ?? []);
  const toggle = (id: string) =>
    setCompared((current) => (current.includes(id) ? current.filter((other) => other !== id) : [...current, id]));

  return (
    <>
      {/* ── Search and filters ── */}
      <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,1fr)_repeat(4,11.5rem)]">
        <div className="relative col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input
            type="search"
            aria-label="Search professionals"
            placeholder="Name, city or speciality"
            value={filters.query}
            onChange={(event) => update({ query: event.target.value })}
            className={`${fieldClass} !pl-10`}
          />
        </div>
        <select aria-label="City" value={filters.place} onChange={(event) => update({ place: event.target.value })} className={fieldClass}>
          <option value="">Any city</option>
          {cities.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <select aria-label="Starting price" value={filters.price} onChange={(event) => update({ price: Number(event.target.value) })} className={fieldClass}>
          {PRICES.map((option, i) => (
            <option key={option.label} value={i}>
              {option.label}
            </option>
          ))}
        </select>
        <select aria-label="Experience" value={filters.minYears} onChange={(event) => update({ minYears: Number(event.target.value) })} className={fieldClass}>
          {YEARS.map((count) => (
            <option key={count} value={count}>
              {count ? `${count}+ years` : "Any experience"}
            </option>
          ))}
        </select>
        <select aria-label="Sort by" value={sort} onChange={(event) => setSort(Number(event.target.value))} className={fieldClass}>
          {SORTS.map((option, i) => (
            <option key={option.label} value={i}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-gray-200">
        <div role="group" aria-label="Profession" className="flex flex-wrap gap-x-6">
          {PROFESSIONS.map((option) => {
            const active = option.category === filters.category;
            return (
              <button
                key={option.category}
                type="button"
                aria-pressed={active}
                onClick={() => update({ category: option.category })}
                className={`-mb-px border-b-2 py-3 text-[14px] font-semibold transition-colors ${
                  active ? "border-[#F26522] text-gray-900" : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p className="flex items-center gap-4 py-3 text-[14px] text-gray-600">
          <span aria-live="polite">{results.length === 1 ? "1 professional" : `${results.length} professionals`}</span>
          {filtered && (
            <button type="button" onClick={() => setFilters(NO_FILTERS)} className="font-semibold text-gray-900 underline decoration-[#F26522] decoration-2 underline-offset-4">
              Clear filters
            </button>
          )}
        </p>
      </div>

      {/* ── Results ── */}
      {results.length === 0 ? (
        <p className="py-24 text-center font-heading text-[27px] italic text-gray-900">No one matches all of those filters.</p>
      ) : (
        <ul className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
          {results.map((person, i) => {
            const isCompared = compared.includes(person.id);
            return (
              <li key={person.id} className="group relative flex gap-4 sm:block">
                <span
                  className={`relative block aspect-square w-28 shrink-0 self-start overflow-hidden rounded-2xl bg-gray-200 outline outline-2 outline-offset-2 transition-[outline-color] duration-300 group-hover:outline-[#F26522] sm:aspect-[3/2] sm:w-auto ${
                    isCompared ? "outline-[#F26522]" : "outline-transparent"
                  }`}
                >
                  <Image src={person.coverImage} alt="" fill priority={i < 3} fetchPriority={i === 0 ? "high" : undefined} sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 112px" className="object-cover" />
                </span>
                <div className="min-w-0 flex-1 sm:mt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-balance font-heading text-[23px] italic leading-tight text-gray-900 sm:text-[27px]">
                      {/* The link covers the whole card; the compare box sits above it. */}
                      <Link href={`/builders/${person.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
                        {person.name}
                      </Link>
                      {person.verified && <BadgeCheck className="ml-2 inline h-4 w-4 text-[#F26522]" aria-label="Verified" />}
                    </h2>
                    <span className="flex shrink-0 items-center gap-1.5 text-[14px] font-semibold tabular-nums text-gray-900">
                      <Star className="h-3.5 w-3.5 fill-[#F26522] text-[#F26522]" aria-hidden />
                      <span className="sr-only">Rated</span>
                      {person.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-gray-600">
                    {person.category} in {city(person)}, {person.experience}
                  </p>
                  <p className="mt-1 hidden truncate text-[14px] text-gray-600 sm:block">{person.specializations.slice(0, 3).join(", ")}</p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 text-[14px] text-gray-600 sm:mt-2">
                    <span>
                      From <span className="font-semibold text-gray-900">{person.startingPrice}</span>
                    </span>
                    <label className={`relative z-10 flex items-center gap-2 py-1.5 font-medium ${!isCompared && compared.length >= MAX_COMPARED ? "text-gray-400" : "cursor-pointer text-gray-900"}`}>
                      <input
                        type="checkbox"
                        checked={isCompared}
                        disabled={!isCompared && compared.length >= MAX_COMPARED}
                        onChange={() => toggle(person.id)}
                        aria-label={`Compare ${person.name}`}
                        className="h-4 w-4 accent-[#F26522]"
                      />
                      Compare
                    </label>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* ── Compare ── */}
      {selected.length > 0 && (
        <div className="fixed inset-x-0 bottom-5 z-40 mx-auto flex w-fit max-w-[calc(100%-9rem)] items-center gap-4 rounded-2xl border border-gray-200 bg-white py-2.5 pl-5 pr-2.5 shadow-lg">
          <span aria-live="polite" className="text-[14px] text-gray-600">
            {selected.length} of {MAX_COMPARED}
            <span className="hidden sm:inline"> selected</span>
          </span>
          <button type="button" onClick={() => setCompared([])} className="text-[14px] font-semibold text-gray-900 hover:text-[#C2410C]">
            Clear
          </button>
          <button
            type="button"
            disabled={selected.length < 2}
            onClick={() => dialogRef.current?.showModal()}
            className="rounded-xl bg-[#1E2320] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-black disabled:bg-gray-200 disabled:text-gray-500"
          >
            Compare
          </button>
        </div>
      )}
      <dialog
        ref={dialogRef}
        aria-labelledby="compare-heading"
        data-lenis-prevent
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto max-h-[88dvh] w-[min(64rem,calc(100%-2rem))] overflow-auto overscroll-contain rounded-2xl bg-white font-body text-gray-900 backdrop:bg-black/50"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 id="compare-heading" className="font-heading text-3xl italic leading-tight sm:text-4xl">
              Side by side.
            </h2>
            <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gray-300 transition-colors hover:border-gray-900">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison">
            <table className="w-full min-w-[34rem] table-fixed text-left align-top text-[14px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <td className="w-28 sm:w-40" />
                  {selected.map((person) => (
                    <th key={person.id} scope="col" className="pb-4 pr-4 align-top font-normal">
                      <Link href={`/builders/${person.id}`} className="font-heading text-[22px] italic leading-tight underline decoration-[#F26522] decoration-1 underline-offset-4 hover:text-[#C2410C]">
                        {person.name}
                      </Link>
                      <span className="mt-1 block text-gray-600">{person.company}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARED.map((row) => (
                  <tr key={row.label} className="border-b border-gray-200 last:border-0">
                    <th scope="row" className="py-3 pr-4 align-top font-normal text-gray-600">
                      {row.label}
                    </th>
                    {selected.map((person) => (
                      <td key={person.id} className="py-3 pr-4 align-top font-medium">
                        {row.value(person)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </>
  );
}
