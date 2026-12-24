"use client";

// Material Marketplace hero: one material and quantity, priced at every supplier
// that stocks it. Totals use each supplier's bulk rate and delivery charge.

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { SUPPLIER_PRODUCTS, formatRupees as rupees } from "@/lib/procurement/data";
import type { SupplierProduct } from "@/lib/procurement/types";

const MATERIALS = [
  { label: "Cement", productId: "prod-001", quantity: 200, step: 50, unit: ["bag", "bags"] },
  { label: "TMT steel", productId: "prod-004", quantity: 5, step: 1, unit: ["tonne", "tonnes"] },
  { label: "Red bricks", productId: "prod-006", quantity: 5000, step: 500, unit: ["brick", "bricks"] },
  { label: "AAC blocks", productId: "prod-007", quantity: 500, step: 100, unit: ["block", "blocks"] },
  { label: "Wiring", productId: "prod-009", quantity: 10, step: 1, unit: ["coil", "coils"] },
  { label: "Pipes", productId: "prod-010", quantity: 50, step: 10, unit: ["pipe", "pipes"] },
];

function quote(offer: SupplierProduct, quantity: number) {
  const bulk = (offer.bulkDiscounts ?? []).filter((d) => quantity >= d.minQty).sort((a, b) => b.minQty - a.minQty)[0];
  const rate = bulk?.pricePerUnit ?? offer.price;
  const problem =
    quantity < offer.minOrderQty
      ? `Minimum order ${offer.minOrderQty.toLocaleString("en-IN")}`
      : quantity > offer.stock
        ? `Only ${offer.stock.toLocaleString("en-IN")} in stock`
        : null;
  return { offer, rate, problem, total: Math.round(rate * quantity) + offer.deliveryCost };
}

const stepClass =
  "flex h-10 w-10 items-center justify-center text-gray-700 transition-colors hover:text-[#C2410C] disabled:opacity-35 disabled:hover:text-gray-700";

export default function PriceComparison() {
  const [material, setMaterial] = useState(MATERIALS[0]);
  const [quantity, setQuantity] = useState(MATERIALS[0].quantity);

  const offers = SUPPLIER_PRODUCTS.filter((sp) => sp.product.id === material.productId);
  const quotes = offers
    .map((offer) => quote(offer, quantity))
    .sort((a, b) => Number(!!a.problem) - Number(!!b.problem) || a.total - b.total);
  const available = quotes.filter((q) => !q.problem);
  const saving = available.length > 1 ? available[available.length - 1].total - available[0].total : 0;
  const [one, many] = material.unit;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_24px_60px_-32px_rgb(80_55_43/0.35)] sm:rounded-3xl sm:p-8">
      <div role="group" aria-label="Material" className="-mx-1 flex flex-wrap gap-x-5 gap-y-1 px-1">
        {MATERIALS.map((option) => {
          const active = option === material;
          return (
            <button
              key={option.productId}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setMaterial(option);
                setQuantity(option.quantity);
              }}
              className={`border-b-2 py-2 text-[14px] font-semibold transition-colors ${
                active ? "border-[#F26522] text-gray-900" : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-heading text-[26px] italic leading-tight text-gray-900 sm:text-[30px]">{offers[0].product.name}</p>
          <p className="mt-1 text-[14px] text-gray-600">Materials and delivery, before GST</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-xl border border-gray-300 focus-within:border-gray-900">
            <button
              type="button"
              aria-label={`Fewer ${many}`}
              disabled={quantity <= material.step}
              onClick={() => setQuantity(Math.max(material.step, quantity - material.step))}
              className={stepClass}
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={99999}
              value={quantity || ""}
              onChange={(event) => setQuantity(Math.min(99999, Math.max(0, Math.floor(Number(event.target.value) || 0))))}
              onBlur={() => quantity < 1 && setQuantity(material.step)}
              aria-label={`Number of ${many}`}
              className="w-16 bg-transparent text-center text-[15px] font-semibold tabular-nums text-gray-900 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <button type="button" aria-label={`More ${many}`} onClick={() => setQuantity(Math.min(99999, quantity + material.step))} className={stepClass}>
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <span className="w-12 text-[14px] text-gray-600">{quantity === 1 ? one : many}</span>
        </div>
      </div>

      {/* Room for three rows, so the panel keeps its height from one material to the next. */}
      <ol aria-live="polite" className="mt-5 border-t border-gray-200 sm:min-h-[202px]">
        {quotes.map(({ offer, rate, problem, total }) => {
          const best = offer === available[0]?.offer;
          return (
            <li key={offer.supplier.id} className="border-b border-gray-200">
              <Link
                href={`/procurement-marketplace/suppliers/${offer.supplier.id}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4"
              >
                <span className="min-w-0">
                  <span className={`block text-[15px] font-semibold transition-colors group-hover:text-[#C2410C] ${problem ? "text-gray-600" : "text-gray-900"}`}>
                    {offer.supplier.name}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-gray-600">
                    {offer.deliveryEta}, {offer.deliveryCost ? `${rupees(offer.deliveryCost)} delivery` : "free delivery"}
                  </span>
                </span>
                <span className="text-right">
                  {problem ? (
                    <span className="block text-[14px] text-gray-600">{problem}</span>
                  ) : (
                    <span className="flex items-center justify-end gap-2.5">
                      {best && available.length > 1 && (
                        <span className="rounded-md bg-[#F26522]/10 px-2 py-0.5 text-[12px] font-semibold text-[#B93E0B]">Lowest</span>
                      )}
                      <span className="text-[18px] font-semibold tabular-nums text-gray-900">{rupees(total)}</span>
                    </span>
                  )}
                  <span className="mt-0.5 block text-[13px] tabular-nums text-gray-600">
                    {rupees(rate)} per {one}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-[14px] text-gray-600">
          {saving > 0 ? (
            <>
              <span className="font-semibold text-gray-900">{rupees(saving)}</span> between the highest and lowest total
            </>
          ) : (
            "Change the quantity to compare more suppliers"
          )}
        </p>
        <Link
          href={`/procurement-marketplace/products/${material.productId}`}
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] underline-offset-4 hover:text-[#C2410C]"
        >
          Open product <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
