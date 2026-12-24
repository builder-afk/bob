"use client";

// Shop icons on the furniture in a picture. Each opens a small card with the nearest piece in the shop.

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import AddButton from "@/components/virtual-staging/AddButton";
import FurniturePhoto from "@/components/virtual-staging/FurniturePhoto";
import type { ShopSpot } from "@/lib/data/visualizerShop";

/** Puts the card beside its icon, on the side with more room. On phones it goes under the picture instead. */
const cardPosition = ({ x, y }: ShopSpot) =>
  ({
    "--left": x < 50 ? `calc(${x}% + 32px)` : "auto",
    "--right": x < 50 ? "auto" : `calc(${100 - x}% + 32px)`,
    "--top": y < 50 ? `calc(${y}% - 22px)` : "auto",
    "--bottom": y < 50 ? "auto" : `calc(${100 - y}% - 22px)`,
  }) as CSSProperties;

export default function ShopSpots({ spots }: { spots: ShopSpot[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = spots.find((spot) => spot.item.id === openId);

  return (
    <>
      {/* A click elsewhere on the picture closes the card. */}
      {open && <div aria-hidden className="absolute inset-0" onClick={() => setOpenId(null)} />}
      {spots.map(({ item, x, y }) => (
        <button
          key={item.id}
          type="button"
          aria-label={`Shop: ${item.name}`}
          aria-expanded={item.id === openId}
          onClick={() => setOpenId(item.id === openId ? null : item.id)}
          style={{ left: `${x}%`, top: `${y}%` }}
          className="group absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full outline-none"
        >
          <span
            className={`grid h-8 w-8 place-items-center rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.35)] ring-4 transition group-hover:scale-110 group-focus-visible:ring-[#F26522] motion-reduce:transition-none sm:h-10 sm:w-10 ${
              item.id === openId ? "bg-[#F26522] text-white ring-white" : "bg-white text-[#F26522] ring-white/35"
            }`}
          >
            <ShoppingBag className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </span>
        </button>
      ))}
      {open && (
        <div
          role="status"
          style={cardPosition(open)}
          className="absolute inset-x-0 top-full z-10 mt-3 flex items-center gap-4 rounded-2xl bg-white p-3 text-left shadow-xl sm:inset-x-auto sm:bottom-[var(--bottom)] sm:left-[var(--left)] sm:right-[var(--right)] sm:top-[var(--top)] sm:mt-0 sm:w-[22rem]"
        >
          <FurniturePhoto item={open.item} sizes="96px" className="w-24 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] text-gray-600">Similar, from our shop</p>
            <Link
              href={`/virtual-staging/furniture/${open.item.id}`}
              className="mt-0.5 line-clamp-2 text-[14px] font-semibold leading-snug text-gray-900 hover:text-[#C2410C]"
            >
              {open.item.name}
            </Link>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span className="text-[14px] tabular-nums text-gray-600">₹{open.item.price.toLocaleString("en-IN")}</span>
              <AddButton item={open.item} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
