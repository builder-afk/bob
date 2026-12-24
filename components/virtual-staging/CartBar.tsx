"use client";

// Appears at the foot of the furniture pages once something is in the cart, and opens it.

import { useState } from "react";
import dynamic from "next/dynamic";
import { cartCount, useStagingCart } from "@/store/useStagingCartStore";

const FurnitureCart = dynamic(() => import("@/components/virtual-staging/FurnitureCart"), { ssr: false });

export default function CartBar() {
  const cart = useStagingCart();
  const [open, setOpen] = useState(false);
  const pieces = cartCount(cart.items);

  return (
    <>
      {pieces > 0 && (
        <div className="fixed inset-x-0 bottom-5 z-40 mx-auto flex w-fit max-w-[calc(100%-9rem)] items-center gap-4 rounded-2xl border border-gray-200 bg-white py-2.5 pl-5 pr-2.5 shadow-lg">
          <span aria-live="polite" className="text-[14px] text-gray-600">
            {pieces === 1 ? "1 piece" : `${pieces} pieces`}
            <span className="hidden sm:inline"> in your cart</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="whitespace-nowrap rounded-xl bg-[#1E2320] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-black"
          >
            View Cart
          </button>
        </div>
      )}
      {open && <FurnitureCart cart={cart} onClose={() => setOpen(false)} />}
    </>
  );
}
