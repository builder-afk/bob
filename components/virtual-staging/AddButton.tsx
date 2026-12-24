"use client";

import { Check, Plus } from "lucide-react";
import type { FurnitureItem } from "@/lib/data/virtualStagingData";
import { useStagingCartStore } from "@/store/useStagingCartStore";

/** Adds one piece in its usual finish. `iconOnly` leaves out the word on every screen, not just phones. */
export default function AddButton({ item, iconOnly }: { item: FurnitureItem; iconOnly?: boolean }) {
  const add = useStagingCartStore((s) => s.add);
  const added = useStagingCartStore((s) => s.items.some((line) => line.furniture.id === item.id));

  return (
    <button
      type="button"
      aria-label={added ? `Add another ${item.name}` : `Add ${item.name} to cart`}
      onClick={() => add(item)}
      className={`relative flex h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border text-[14px] font-semibold transition-colors ${iconOnly ? "" : "sm:px-3.5"} ${
        added ? "border-[#F26522] text-[#C2410C]" : "border-gray-300 text-gray-900 hover:border-gray-900"
      }`}
    >
      {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      {!iconOnly && <span className="hidden sm:inline">{added ? "Added" : "Add"}</span>}
    </button>
  );
}
