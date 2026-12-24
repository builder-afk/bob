import type { CartItem, ProcurementMode } from "./types";

const TRANSPORT_MULTIPLIER: Partial<Record<ProcurementMode, number>> = {
  lowest_cost: 1.15,
  fastest: 0.85,
  single_supplier: 0.7,
  split: 1.05,
};

/** The estimate shown in the cart and sent with the order request, so both always agree. */
export function cartTotals(cart: CartItem[], mode: ProcurementMode) {
  const suppliers = new Set(cart.map((item) => item.supplierId)).size;
  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const transport = suppliers ? Math.max(750, Math.round(suppliers * 480 * (TRANSPORT_MULTIPLIER[mode] ?? 1))) : 0;
  const unloading = suppliers * 350;
  const gst = Math.round(subtotal * 0.18);
  return { subtotal, transport, unloading, gst, total: subtotal + transport + unloading + gst };
}
