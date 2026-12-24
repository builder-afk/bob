import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MaterialHatch from "@/components/procurement/MaterialHatch";
import MaterialSearch from "@/components/procurement/MaterialSearch";
import PriceComparison from "@/components/procurement/PriceComparison";
import PriceTrends from "@/components/procurement/PriceTrends";
import SupplierList from "@/components/procurement/SupplierList";
import { CATEGORIES, PRODUCTS } from "@/lib/procurement/data";

const description =
  "Compare prices, delivery charges and minimum orders for cement, steel, bricks and more, from building material suppliers in Bengaluru.";

export const metadata: Metadata = {
  title: "Material Marketplace",
  description,
  alternates: { canonical: "/procurement-marketplace" },
  openGraph: { title: "Material Marketplace | Builder's Central", description, url: "/procurement-marketplace", type: "website" },
};

// Only the categories that have something to show when opened.
const STOCKED = CATEGORIES.filter((category) => PRODUCTS.some((product) => product.category === category.id));

const PATHS = [
  {
    title: "Buying for a whole project?",
    text: "Describe what you need once, and we'll come back to you with prices.",
    label: "Request quotes",
    href: "/procurement-marketplace/rfq",
  },
  {
    title: "Sell building materials?",
    text: "Apply with your shop or yard, and we'll contact you to set it up.",
    label: "Become a supplier",
    href: "/procurement-marketplace/supplier-portal",
  },
];

export default function MaterialMarketplacePage() {
  return (
    <div className="bg-slate-50 pb-20 font-body sm:pb-24">
      {/* ── Search, and the same order priced at every supplier ── */}
      <div className="relative pb-6 pt-28 sm:pb-10 lg:pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage: "linear-gradient(#000 60%, transparent)",
          }}
        />
        <section className="section-container relative grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <h1 className="text-balance font-heading text-5xl italic leading-[0.98] tracking-[-0.02em] text-gray-900 sm:text-6xl lg:text-7xl">
              One order. Every supplier’s price.
            </h1>
            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
              Compare building material suppliers on what you will actually pay: bulk rate, delivery and minimum order included.
            </p>
            <div className="mt-8 max-w-md">
              <MaterialSearch />
            </div>
          </div>
          <PriceComparison />
        </section>
      </div>

      <div className="section-container">
        {/* ── Categories, marked with their drawing hatch ── */}
        <section aria-labelledby="materials-heading" className="py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="materials-heading" className="font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              From slab to finish.
            </h2>
            <Link
              href="/procurement-marketplace/discover"
              className="inline-flex items-center gap-2 pb-1 text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] underline-offset-4 hover:text-[#C2410C]"
            >
              Browse all materials <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 md:grid-cols-4">
            {STOCKED.map((category) => (
              <li key={category.id}>
                <Link href={`/procurement-marketplace/discover?category=${category.id}`} className="group block">
                  <span className="block aspect-[5/3] overflow-hidden rounded-xl border border-gray-200 bg-white text-gray-400 transition-colors duration-300 group-hover:border-[#F26522] group-hover:text-[#F26522] sm:rounded-2xl">
                    <MaterialHatch category={category.id} />
                  </span>
                  <span className="mt-4 block font-heading text-[23px] italic leading-tight text-gray-900 sm:text-[27px]">{category.name}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-gray-600">{category.subcategories.slice(0, 3).join(", ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <SupplierList />
        <PriceTrends />

        {/* ── Two ways in ── */}
        <section aria-label="Quotes and suppliers" className="grid border-y border-gray-200 md:grid-cols-2 md:divide-x md:divide-gray-200">
          {PATHS.map((path) => (
            <div key={path.href} className="border-gray-200 py-10 first:border-b md:py-14 md:first:border-b-0 md:first:pr-12 md:last:pl-12">
              <h2 className="font-heading text-[32px] italic leading-tight text-gray-900 sm:text-4xl">{path.title}</h2>
              <p className="mt-3 max-w-sm text-pretty text-base leading-relaxed text-gray-600">{path.text}</p>
              <Link
                href={path.href}
                className="mt-7 inline-flex items-center gap-2.5 rounded-xl border border-gray-300 px-6 py-3.5 text-[14px] font-semibold text-gray-900 transition-colors hover:border-gray-900"
              >
                {path.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
