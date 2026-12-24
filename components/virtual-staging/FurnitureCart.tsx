"use client";

// The furniture cart and its order form, in a panel at the side of the page.

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Minus, Plus, X } from "lucide-react";
import FurniturePhoto from "@/components/virtual-staging/FurniturePhoto";
import InquiryError from "@/components/ui/InquiryError";
import { Field } from "@/components/ui/RequestForm";
import { submitInquiry } from "@/lib/api/inquiry";
import { cartCount, type useStagingCart } from "@/store/useStagingCartStore";

const PAYMENT_METHODS = ["UPI", "Card or net banking", "EMI"];

/** Taken off a cart with at least three different pieces. */
const BUNDLE_DISCOUNT = 0.15;

const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const darkButton =
  "flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-black disabled:opacity-60";

type Cart = ReturnType<typeof useStagingCart>;

export default function FurnitureCart({ cart, onClose }: { cart: Cart; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => dialogRef.current?.showModal(), []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-heading"
      data-lenis-prevent
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="m-0 ml-auto h-full max-h-none w-full max-w-lg overflow-y-auto overscroll-contain bg-white font-body text-gray-900 backdrop:bg-black/50"
    >
      <CartContent cart={cart} close={() => dialogRef.current?.close()} />
    </dialog>
  );
}

function CartContent({ cart, close }: { cart: Cart; close: () => void }) {
  const { items } = cart;
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<{ error: string; details: string } | null>(null);
  /** The last saved order, kept because the cart is emptied once it is saved. */
  const [placed, setPlaced] = useState<{ refNumber: string; pieces: number; total: string } | null>(null);

  const pieces = cartCount(items);
  const subtotal = items.reduce((sum, { furniture, quantity }) => sum + furniture.price * quantity, 0);
  const discount = items.length >= 3 ? Math.round(subtotal * BUNDLE_DISCOUNT) : 0;
  const total = rupees(subtotal - discount);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    const message = [
      ...items.map(
        ({ furniture, variant, quantity }) => `${quantity} x ${furniture.name}, ${variant.name}: ${rupees(furniture.price * quantity)}`,
      ),
      discount > 0 && `Bundle discount: -${rupees(discount)}`,
      `Total: ${total}`,
      `Preferred payment: ${field("payment")}`,
      `Deliver to: ${[field("address"), field("pincode")].filter(Boolean).join(", ")}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitting(true);
    setFailure(null);
    const result = await submitInquiry({
      name: field("name"),
      email: field("email"),
      phone: field("phone"),
      service: "Furniture order request",
      message,
      source: "Virtual Staging shop",
    });
    setSubmitting(false);

    if (result.ok) {
      setPlaced({ refNumber: result.refNumber, pieces, total });
      cart.clear();
    } else {
      setFailure({
        error: result.error,
        details: `Hi Builder's Central, I'm ${field("name")}. I'd like to order:\n\n${message}\n\nPhone: ${field("phone")}`,
      });
    }
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 id="cart-heading" className="font-heading text-4xl italic leading-tight">Your cart.</h2>
        <button type="button" aria-label="Close" onClick={close} className="flex h-11 w-11 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-900">
          <X className="h-5 w-5" />
        </button>
      </div>

      {placed && items.length === 0 ? (
        <div role="status" className="py-16 text-center">
          <h3 className="font-heading text-[27px] italic leading-tight">We have your order request.</h3>
          <p className="mx-auto mt-4 max-w-sm text-pretty text-[15px] leading-relaxed text-gray-600">
            We&apos;ll contact you to confirm stock, delivery and payment. You haven&apos;t been charged.
          </p>
          <p className="mt-5 text-[15px] font-semibold">Reference: {placed.refNumber}</p>
          <p className="mt-1 text-[14px] text-gray-600">
            {placed.pieces === 1 ? "1 piece" : `${placed.pieces} pieces`}, {placed.total}
          </p>
          <button type="button" onClick={close} className={`mt-8 ${darkButton}`}>
            Done
          </button>
        </div>
      ) : items.length === 0 ? (
        <p className="py-24 text-center text-[15px] text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          <ul className="mt-4 border-t border-gray-200">
            {items.map(({ furniture, variant, quantity }) => (
              <li key={`${furniture.id}-${variant.id}`} className="flex gap-4 border-b border-gray-200 py-4">
                <FurniturePhoto item={furniture} sizes="72px" className="w-[72px] shrink-0 self-start rounded-xl" />
                <div className="min-w-0 flex-1 text-[14px]">
                  <p className="font-semibold leading-snug">{furniture.name}</p>
                  <p className="mt-0.5 text-gray-600">{variant.name}</p>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <div className="flex items-center rounded-xl border border-gray-300">
                      <button type="button" aria-label={`One fewer ${furniture.name}`} onClick={() => cart.updateQuantity(furniture.id, -1)} className="flex h-9 w-9 items-center justify-center hover:text-[#C2410C]">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center tabular-nums">{quantity}</span>
                      <button type="button" aria-label={`One more ${furniture.name}`} onClick={() => cart.updateQuantity(furniture.id, 1)} className="flex h-9 w-9 items-center justify-center hover:text-[#C2410C]">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button type="button" aria-label={`Remove ${furniture.name}`} onClick={() => cart.remove(furniture.id)} className="py-2 text-gray-600 hover:text-[#C2410C]">
                      Remove
                    </button>
                    <span className="ml-auto font-semibold tabular-nums">{rupees(furniture.price * quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 py-5 text-[14px] tabular-nums text-gray-600">
            {discount > 0 && (
              <>
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd>{rupees(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>15% off three or more pieces</dt>
                  <dd>-{rupees(discount)}</dd>
                </div>
              </>
            )}
            <div className="flex justify-between">
              <dt>Delivery and assembly</dt>
              <dd>Free</dd>
            </div>
            <div className="flex justify-between pt-1 text-[18px] font-semibold text-gray-900">
              <dt>Total</dt>
              <dd>{total}</dd>
            </div>
          </dl>

          <form onSubmit={handleSubmit} className="grid gap-5 border-t border-gray-200 pt-6 sm:grid-cols-2">
            <Field label="Your name" name="name" autoComplete="name" required />
            <Field label="Phone or WhatsApp" name="phone" type="tel" autoComplete="tel" required />
            <Field label="Email" name="email" type="email" autoComplete="email" required wide />
            <Field label="Delivery address" name="address" autoComplete="street-address" required wide />
            <Field label="Pincode" name="pincode" inputMode="numeric" autoComplete="postal-code" required />
            <Field as="select" label="Preferred payment" name="payment">
              {PAYMENT_METHODS.map((method) => (
                <option key={method}>{method}</option>
              ))}
            </Field>
            <div className="sm:col-span-2">
              {failure && (
                <div className="mb-4">
                  <InquiryError {...failure} />
                </div>
              )}
              <button type="submit" disabled={submitting} className={darkButton}>
                {submitting ? "Sending..." : "Request This Order"} {!submitting && <ArrowRight className="h-4 w-4" />}
              </button>
              <p className="mt-3 text-center text-[13px] text-gray-600">No payment is taken now. We&apos;ll contact you to confirm first.</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
