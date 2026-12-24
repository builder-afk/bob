"use client";

// Material Marketplace section: the suppliers as a list that is quick to compare.

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { CATEGORIES, SUPPLIERS, getSupplierTypeLabel } from "@/lib/procurement/data";
import type { Supplier } from "@/lib/procurement/types";

const SHOWN = 6;

const ORDERS: { label: string; compare: (a: Supplier, b: Supplier) => number }[] = [
  { label: "Nearest", compare: (a, b) => (a.distance ?? 999) - (b.distance ?? 999) },
  { label: "Best rated", compare: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount },
];

const sells = (supplier: Supplier) => {
  const names = supplier.categories.map((id) => CATEGORIES.find((c) => c.id === id)?.name).filter(Boolean);
  return names.length > 3 ? `${names.slice(0, 3).join(", ")} and more` : names.join(", ");
};

export default function SupplierList() {
  const [order, setOrder] = useState(ORDERS[0]);

  return (
    <section aria-labelledby="suppliers-heading" className="py-20 sm:py-24">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="suppliers-heading" className="font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Suppliers near your site.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
            Local shops, dealers and manufacturers. Distances are from Whitefield, Bengaluru.
          </p>
        </div>
        <div role="group" aria-label="Sort suppliers" className="flex gap-6">
          {ORDERS.map((option) => {
            const active = option === order;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={active}
                onClick={() => setOrder(option)}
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
        {[...SUPPLIERS].sort(order.compare).slice(0, SHOWN).map((supplier) => (
          <li key={supplier.id} className="border-b border-gray-200">
            <Link
              href={`/procurement-marketplace/suppliers/${supplier.id}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1.5 py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_7rem_5rem_1.25rem]"
            >
              <span className="min-w-0">
                <span className="block text-balance font-heading text-[23px] italic leading-tight text-gray-900 transition-colors group-hover:text-[#C2410C] sm:text-[27px]">
                  {supplier.name}
                </span>
                <span className="mt-0.5 block text-[14px] text-gray-600">
                  {getSupplierTypeLabel(supplier.type)}, {supplier.yearsInBusiness} years in business
                </span>
              </span>
              {/* On phones the distance moves up beside the name. */}
              <span className="order-3 text-[14px] text-gray-600 md:order-none">{sells(supplier)}</span>
              <span className="order-4 flex items-center justify-end gap-1.5 text-[14px] tabular-nums text-gray-600 md:order-none md:justify-start">
                <Star className="h-3.5 w-3.5 fill-[#F26522] text-[#F26522]" aria-hidden />
                <span className="font-semibold text-gray-900">
                  <span className="sr-only">Rated </span>
                  {supplier.rating.toFixed(1)}
                </span>
                <span>
                  ({supplier.reviewCount}
                  <span className="sr-only"> reviews</span>)
                </span>
              </span>
              <span className="order-2 text-right text-[14px] font-semibold tabular-nums text-gray-900 md:order-none">{supplier.distance} km</span>
              <ArrowRight className="hidden h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#F26522] md:block" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center">
        <Link
          href="/procurement-marketplace/suppliers"
          className="inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
        >
          See all suppliers <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
