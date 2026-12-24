// One furniture cart for every virtual staging surface: the virtual staging page,
// category pages and product pages.
// Saved to localStorage so it survives moving between pages and reloads.

import { useEffect } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { FurnitureItem, MaterialVariant } from "@/lib/data/virtualStagingData";

export interface CartItem {
  furniture: FurnitureItem;
  variant: MaterialVariant;
  quantity: number;
}

interface StagingCartState {
  items: CartItem[];
  /** Add `quantity` of an item in a finish (defaults to its default finish). */
  add: (item: FurnitureItem, variant?: MaterialVariant, quantity?: number) => void;
  /** Change every line of this item by `delta`; lines that reach 0 are removed. */
  updateQuantity: (itemId: string, delta: number) => void;
  /** Remove every line of this item. */
  remove: (itemId: string) => void;
  /** Empty the cart, once its order has been saved. */
  clear: () => void;
}

export const useStagingCartStore = create<StagingCartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item, variant = item.defaultMaterial, quantity = 1) =>
        set((s) => {
          const idx = s.items.findIndex((ci) => ci.furniture.id === item.id && ci.variant.id === variant.id);
          if (idx === -1) return { items: [...s.items, { furniture: item, variant, quantity }] };
          return { items: s.items.map((ci, i) => (i === idx ? { ...ci, quantity: ci.quantity + quantity } : ci)) };
        }),
      updateQuantity: (itemId, delta) =>
        set((s) => ({
          items: s.items
            .map((ci) => (ci.furniture.id === itemId ? { ...ci, quantity: ci.quantity + delta } : ci))
            .filter((ci) => ci.quantity > 0),
        })),
      remove: (itemId) => set((s) => ({ items: s.items.filter((ci) => ci.furniture.id !== itemId) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "bc-staging-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      // Read localStorage only after mount, so the server render and the
      // first client render agree (an empty cart) and hydration never fails.
      skipHydration: true,
    },
  ),
);

/** Use the shared cart from a component; loads the saved cart on mount. */
export function useStagingCart() {
  useEffect(() => {
    if (!useStagingCartStore.persist.hasHydrated()) void useStagingCartStore.persist.rehydrate();
  }, []);
  return useStagingCartStore();
}

export const cartCount = (items: CartItem[]) => items.reduce((n, ci) => n + ci.quantity, 0);
