"use client";

// Every piece of furniture, with search, kinds and sorting. More pieces appear as the visitor scrolls.

import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import FurnitureCard from "@/components/virtual-staging/FurnitureCard";
import FurnitureKinds from "@/components/virtual-staging/FurnitureKinds";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { FURNITURE_PAGES, isOnPage } from "@/lib/data/stagingCategories";
import type { Piece } from "@/lib/data/virtualStagingData";

const SORTS: { label: string; compare?: (a: Piece, b: Piece) => number }[] = [
  { label: "Featured" },
  { label: "Lowest price", compare: (a, b) => a.price - b.price },
  { label: "Highest price", compare: (a, b) => b.price - a.price },
];

const PAGE = 20;

const START = { kind: "", query: "", sort: 0, shown: PAGE };

/** How each list was left, so that coming back from a piece returns to the same place in it. */
const lastViews = new Map<string, typeof START>();

const fieldClass =
  "h-12 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-[14px] text-gray-900 transition-colors hover:border-gray-400 focus:border-[#F26522]";

/** Descriptions and tags to search in, by piece. Loaded with the first search, since most visits have none. */
async function loadSearchText() {
  const { getAllFurnitureItems } = await import("@/lib/data/virtualStagingData");
  return new Map(getAllFurnitureItems().map((item) => [item.id, [item.description, ...item.tags].join(" ")]));
}

interface FurnitureCatalogProps {
  /** Every piece, or with `only`, that kind's pieces. */
  pieces: Piece[];
  counts: Record<string, number>;
  /** Stay on this kind of furniture. The filter then leads to the other kinds' pages. */
  only?: string;
}

export default function FurnitureCatalog({ pieces, counts, only = "" }: FurnitureCatalogProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState(() => lastViews.get(only) ?? START);
  const { query, sort, shown } = view;
  const kind = only || view.kind;
  const search = useDebouncedValue(query);
  const [searchText, setSearchText] = useState<Map<string, string>>();

  const searching = search.trim() !== "";
  useEffect(() => {
    if (searching && !searchText) loadSearchText().then(setSearchText, () => {});
  }, [searching, searchText]);

  useEffect(() => {
    lastViews.set(only, view);
  }, [only, view]);

  const results = useMemo(() => {
    const page = FURNITURE_PAGES.find((option) => option.slug === kind);
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    const found = pieces.filter((item) => {
      const text = [item.name, item.category, searchText?.get(item.id)].join(" ").toLowerCase();
      return (!page || isOnPage(item, page)) && words.every((word) => text.includes(word));
    });
    const { compare } = SORTS[sort];
    return compare ? found.sort(compare) : found;
  }, [pieces, kind, search, searchText, sort]);

  // Add the next pieces shortly before the visitor reaches the end of the list.
  const more = results.length > shown;
  useEffect(() => {
    if (!more || !endRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setView((current) => ({ ...current, shown: current.shown + PAGE })),
      { rootMargin: "0px 0px 1000px" },
    );
    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, [more, shown]);

  const change = (next: Partial<typeof START>) => {
    setView((current) => ({ ...current, ...next, shown: PAGE }));
    // From further down the list, go back to its start.
    const section = sectionRef.current;
    if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView({ behavior: "instant" });
  };

  return (
    <section ref={sectionRef} id="furniture" aria-label="Furniture" className={`scroll-mt-20 ${only ? "mt-8" : "mt-20 sm:mt-24"}`}>
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          {!only && (
            <h2 className="mb-4 font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl">Shop the furniture.</h2>
          )}
          <p className="text-pretty text-base leading-relaxed text-gray-600">Add three or more different pieces and take 15% off.</p>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_9.5rem] gap-3 lg:w-[28rem]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            <input
              type="search"
              aria-label="Search furniture"
              placeholder="Walnut, cane, rug"
              value={query}
              onChange={(event) => change({ query: event.target.value })}
              className={`${fieldClass} !pl-10`}
            />
          </div>
          <select aria-label="Sort by" value={sort} onChange={(event) => change({ sort: Number(event.target.value) })} className={fieldClass}>
            {SORTS.map((option, i) => (
              <option key={option.label} value={i}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-x-10 lg:mt-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <FurnitureKinds counts={counts} active={kind} onSelect={only ? undefined : (slug) => change({ kind: slug })} />
        <div className="min-w-0">
          <p aria-live="polite" className="sr-only">
            {results.length === 1 ? "1 piece" : `${results.length} pieces`}
          </p>
          {results.length === 0 ? (
            <p className="py-24 text-center font-heading text-[27px] italic text-gray-900">Nothing matches that search.</p>
          ) : (
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:mt-0 xl:grid-cols-4 2xl:grid-cols-5">
              {results.slice(0, shown).map((item) => (
                <FurnitureCard key={item.id} item={item} />
              ))}
            </ul>
          )}
          <div ref={endRef} />
        </div>
      </div>
    </section>
  );
}
