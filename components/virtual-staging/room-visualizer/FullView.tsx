"use client";

// The room picture across the whole screen, with shop icons on the furniture.
// Where there is no furniture to put them on, one button opens a list of pieces instead.

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import FurnitureCart from "@/components/virtual-staging/LazyFurnitureCart";
import ShopSpots from "./ShopSpots";
import AddButton from "@/components/virtual-staging/AddButton";
import FurniturePhoto from "@/components/virtual-staging/FurniturePhoto";
import type { ViewMode } from "./RoomViewport";
import { AS_PHOTOGRAPHED, type RoomId } from "@/lib/data/roomVisualizerData";
import { piecesForLook, spotsForLook } from "@/lib/data/visualizerShop";
import { cartCount, useStagingCart } from "@/store/useStagingCartStore";

interface FullViewProps {
  title: string;
  /** The floor and furniture on show. */
  look: string;
  roomId: RoomId;
  furnitureId: string;
  mode: ViewMode;
  /** The visitor's own photo, where the furniture could be anywhere. */
  ownRoom: boolean;
  /** Width divided by height of the picture. */
  ratio: number;
  /** The Before, After and Compare buttons. */
  controls: ReactNode;
  /** The picture. */
  children: ReactNode;
  onClose: () => void;
}

export default function FullView({ title, look, roomId, furnitureId, mode, ownRoom, ratio, controls, children, onClose }: FullViewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [listOpen, setListOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const cart = useStagingCart();
  // The icons sit on the furniture that can be seen, so there are none while comparing.
  const lookSpots = ownRoom ? [] : spotsForLook(roomId, mode === "before" ? AS_PHOTOGRAPHED : furnitureId);
  const spots = mode === "compare" ? [] : lookSpots;
  // Looks that cannot have icons have a list instead.
  const pieces = lookSpots.length > 0 ? [] : piecesForLook(roomId, furnitureId);
  const shopping = listOpen && pieces.length > 0;
  const inCart = cartCount(cart.items);

  useEffect(() => dialogRef.current?.showModal(), []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title}, full view`}
      data-lenis-prevent
      onClose={(event) => event.target === event.currentTarget && onClose()}
      className="m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-[#1E2320] font-body text-[#50372b]"
    >
      <div className="flex h-full flex-col lg:flex-row">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-4 py-2 pl-5 pr-2 text-white">
            <p className="min-w-0 truncate text-[15px]">
              <span className="font-semibold">{title}</span>
              <span className="ml-3 hidden text-white/70 sm:inline">{look}</span>
            </p>
            <button
              type="button"
              aria-label="Close full view"
              onClick={() => dialogRef.current?.close()}
              className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/10"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* The picture is as large as fits, whole, at its own shape. */}
          <div className="grid min-h-0 flex-1 place-items-center px-2 [container-type:size] sm:px-4">
            <div className="relative" style={{ width: `min(100cqw, calc(100cqh * ${ratio}))` }}>
              {children}
              <ShopSpots key={spots.map((spot) => spot.item.id).join()} spots={spots} />
              {pieces.length > 0 && !shopping && (
                <button
                  type="button"
                  onClick={() => setListOpen(true)}
                  className="absolute bottom-3 right-3 flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-[#50372b] shadow-lg transition-colors hover:text-[#C2410C] sm:bottom-5 sm:right-5"
                >
                  <ShoppingBag className="h-4 w-4 text-[#F26522]" />
                  Shop this look
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 p-3">
            {controls}
            {inCart > 0 && (
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="min-h-[52px] cursor-pointer rounded-full bg-[#F26522] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#d9541a]"
              >
                View Cart ({inCart})
              </button>
            )}
          </div>
        </div>

        {shopping && (
          <aside aria-label="Shop this look" className="flex h-[52%] shrink-0 flex-col bg-white lg:h-full lg:w-[24rem]">
            <div className="flex items-start justify-between gap-4 pl-5 pr-2 pt-4">
              <div>
                <h2 className="font-heading text-[27px] italic leading-tight text-gray-900">Shop this look.</h2>
                <p className="mt-1 text-[14px] text-gray-600">Pieces that suit it, not the exact ones pictured.</p>
              </div>
              <button
                type="button"
                aria-label="Close shop"
                onClick={() => setListOpen(false)}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-3 min-h-0 flex-1 overflow-y-auto border-t border-gray-200 px-5">
              {pieces.map((item) => (
                <li key={item.id} className="relative flex items-center gap-4 border-b border-gray-200 py-3">
                  <FurniturePhoto item={item} sizes="72px" className="w-[72px] shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/virtual-staging/furniture/${item.id}`}
                      className="line-clamp-2 text-[14px] font-semibold leading-snug text-gray-900 after:absolute after:inset-0 hover:text-[#C2410C]"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-[14px] tabular-nums text-gray-600">₹{item.price.toLocaleString("en-IN")}</p>
                  </div>
                  <AddButton item={item} iconOnly />
                </li>
              ))}
              <li className="py-4">
                <Link
                  href="/virtual-staging#furniture"
                  className="text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] decoration-2 underline-offset-4 hover:text-[#C2410C]"
                >
                  Shop all furniture
                </Link>
              </li>
            </ul>
          </aside>
        )}
      </div>
      {cartOpen && <FurnitureCart cart={cart} onClose={() => setCartOpen(false)} />}
    </dialog>
  );
}
