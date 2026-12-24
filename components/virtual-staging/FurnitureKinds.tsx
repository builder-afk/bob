import { useEffect, useRef } from "react";
import Link from "next/link";
import { FURNITURE_PAGES, isOnPage } from "@/lib/data/stagingCategories";
import { getAllFurnitureItems } from "@/lib/data/virtualStagingData";

const ITEMS = getAllFurnitureItems();

/** Every kind of furniture and how many pieces it has, starting with all of them. */
const KINDS = [
  { slug: "", label: "All furniture", count: ITEMS.length },
  ...FURNITURE_PAGES.map((page) => ({ slug: page.slug, label: page.label, count: ITEMS.filter((item) => isOnPage(item, page)).length })),
];

interface FurnitureKindsProps {
  /** Empty for all furniture. */
  active: string;
  /** Leave out to make each kind a link to its own page. */
  onSelect?: (slug: string) => void;
}

/** The furniture filter: a list at the side of the grid, or a row to swipe along on phones and tablets. */
export default function FurnitureKinds({ active, onSelect }: FurnitureKindsProps) {
  const rowRef = useRef<HTMLElement>(null);

  // Keep the chosen kind in view in the row.
  useEffect(() => {
    const row = rowRef.current;
    const chosen = row?.querySelector<HTMLElement>("[aria-pressed=true], [aria-current=page]");
    if (row && chosen) row.scrollTo({ left: chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2 });
  }, [active]);

  const items = KINDS.map(({ slug, label, count }) => {
    const className = `flex w-full items-baseline justify-between gap-2 whitespace-nowrap border-b-2 py-3 text-left text-[14px] transition-colors lg:whitespace-normal lg:border-b-0 lg:border-l-2 lg:py-[7px] lg:pl-4 ${
      slug === active ? "border-[#F26522] font-semibold text-gray-900" : "border-transparent text-gray-600 hover:text-gray-900"
    }`;
    const content = (
      <>
        {label}
        <span className="text-[13px] font-normal tabular-nums text-gray-500">{count}</span>
      </>
    );
    return (
      <li key={slug} className="shrink-0">
        {onSelect ? (
          <button
            type="button"
            aria-pressed={slug === active}
            onClick={() => onSelect(slug)}
            className={className}
          >
            {content}
          </button>
        ) : (
          <Link
            href={slug ? `/virtual-staging/category/${slug}` : "/virtual-staging#furniture"}
            aria-current={slug === active ? "page" : undefined}
            className={className}
          >
            {content}
          </Link>
        )}
      </li>
    );
  });

  return (
    <nav
      ref={rowRef}
      aria-label="Kinds of furniture"
      data-lenis-prevent
      className="sticky top-16 z-20 -mx-6 self-start overflow-x-auto border-b border-gray-200 bg-slate-50 px-6 [scrollbar-width:none] md:-mx-8 md:px-8 lg:top-24 lg:mx-0 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:border-b-0 lg:px-0"
    >
      <ul className="flex gap-x-6 lg:block lg:border-l lg:border-gray-200">{items}</ul>
    </nav>
  );
}
