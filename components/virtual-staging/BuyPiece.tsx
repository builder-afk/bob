"use client";

// Finish, quantity and the add button on a furniture page.

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FurnitureItem } from "@/lib/data/virtualStagingData";
import { useStagingCartStore } from "@/store/useStagingCartStore";

const stepClass = "flex h-12 w-11 items-center justify-center text-gray-900 hover:text-[#C2410C] disabled:text-gray-400";

export default function BuyPiece({ item }: { item: FurnitureItem }) {
  const add = useStagingCartStore((s) => s.add);
  const [finish, setFinish] = useState(item.defaultMaterial);
  const [quantity, setQuantity] = useState(1);
  const inCart = useStagingCartStore((s) => s.items.some((line) => line.furniture.id === item.id && line.variant.id === finish.id));

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="text-[15px] font-semibold text-gray-900">Finish</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {item.availableVariants.map((variant) => (
            <label
              key={variant.id}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-4 text-[14px] text-gray-900 transition-colors hover:border-gray-900 has-checked:border-[#F26522] has-focus-visible:ring-2 has-focus-visible:ring-[#F26522]"
            >
              <input type="radio" name="finish" checked={variant.id === finish.id} onChange={() => setFinish(variant)} className="sr-only" />
              <span aria-hidden className="h-5 w-5 shrink-0 rounded-full border border-black/15" style={{ backgroundColor: variant.colorHex }} />
              {variant.name}
            </label>
          ))}
        </div>
        {item.availableVariants.length > 1 && <p className="mt-3 text-[14px] text-gray-600">The photo stays the same for every finish.</p>}
      </fieldset>

      <div className="mt-6 flex gap-3">
        <div className="flex items-center rounded-xl border border-gray-300 bg-white">
          <button type="button" aria-label="One fewer" disabled={quantity === 1} onClick={() => setQuantity((n) => n - 1)} className={stepClass}>
            <Minus className="h-4 w-4" />
          </button>
          <span aria-live="polite" className="w-6 text-center text-[15px] font-semibold tabular-nums text-gray-900">
            {quantity}
          </span>
          <button type="button" aria-label="One more" onClick={() => setQuantity((n) => n + 1)} className={stepClass}>
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            add(item, finish, quantity);
            setQuantity(1);
          }}
          className="flex-1 rounded-xl bg-[#1E2320] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-black"
        >
          {inCart ? "Add Another" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
