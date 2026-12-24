"use client";

import { useShallow } from "zustand/react/shallow";
import { useState } from "react";
import Link from "next/link";
import RequestForm, { ContactFields, Field, legendClass } from "@/components/ui/RequestForm";
import { cartTotals } from "@/lib/procurement/cart";
import { formatRupees } from "@/lib/procurement/data";
import { useProcurementStore } from "@/store/useProcurementStore";

export default function OrderRequestPage() {
  const { cart, clearCart, procurementMode } = useProcurementStore(
    useShallow((s) => ({ cart: s.cart, clearCart: s.clearCart, procurementMode: s.procurementMode })),
  );
  const [sent, setSent] = useState(false);
  const totals = cartTotals(cart, procurementMode);
  const costs = [
    ["Materials", totals.subtotal],
    ["Delivery", totals.transport],
    ["Unloading", totals.unloading],
    ["GST (18%)", totals.gst],
  ] as const;

  // The cart is emptied once the order is saved, and the form then shows the confirmation.
  if (cart.length === 0 && !sent) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center font-body sm:px-6">
        <h1 className="font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl">Your cart is empty.</h1>
        <Link
          href="/procurement-marketplace/discover"
          className="mt-8 inline-flex rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
        >
          Browse Materials
        </Link>
      </div>
    );
  }

  return (
    <RequestForm
      title="Send your order."
      intro="Tell us where it's going. We'll confirm stock, prices and delivery with you before you pay."
      service="Material order request"
      source="Marketplace checkout"
      opening="I'd like to order these materials."
      savedTitle="We have your order request."
      savedText="We'll contact you to confirm stock, prices, delivery and payment. You haven't been charged."
      submitLabel="Send Order Request"
      lines={[
        ...cart.map(
          (item) =>
            `${item.quantity} ${item.unit} x ${item.productName ?? item.product.name} from ${item.supplierName} at ${formatRupees(item.unitPrice)}: ${formatRupees(item.total)}`
        ),
        ...costs.slice(1).map(([label, amount]) => `${label}: ${formatRupees(amount)}`),
        `Estimated total: ${formatRupees(totals.total)}`,
      ]}
      onSaved={() => {
        setSent(true);
        clearCart();
      }}
      aside={
        <>
          <h2 className={legendClass}>Your order</h2>
          <ul className="mt-5 space-y-3 text-[14px]">
            {cart.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-4">
                <span className="min-w-0">
                  <span className="block font-medium text-gray-900">{item.productName ?? item.product.name}</span>
                  <span className="block text-[13px] text-gray-600">
                    {item.quantity} {item.unit}, {item.supplierName}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums text-gray-900">{formatRupees(item.total)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2.5 border-t border-gray-200 pt-5 text-[14px] text-gray-600">
            {costs.map(([label, amount]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt>{label}</dt>
                <dd className="tabular-nums text-gray-900">{formatRupees(amount)}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 border-t border-gray-200 pt-4 text-gray-900">
              <dt className="text-[15px] font-semibold">Estimated total</dt>
              <dd className="text-[20px] font-semibold tabular-nums">{formatRupees(totals.total)}</dd>
            </div>
          </dl>
        </>
      }
    >
      <fieldset>
        <legend className={legendClass}>Delivery</legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field wide label="Site address" name="Deliver to" autoComplete="street-address" required />
          <Field label="City" name="City" autoComplete="address-level2" required />
          <Field label="PIN code" name="PIN code" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{6}" title="6 digits" required />
          <Field as="select" wide label="Road access" name="Road access">
            <option>Wide road, heavy trucks can reach the site</option>
            <option>Standard road, medium trucks only</option>
            <option>Narrow lane, small vehicles only</option>
          </Field>
          <Field as="textarea" wide label="Anything we should know? (optional)" name="Notes" />
        </div>
      </fieldset>
      <ContactFields company="Company (optional)" />
    </RequestForm>
  );
}
