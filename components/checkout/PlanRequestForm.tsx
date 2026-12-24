"use client";

// Choose a plan and extras, then send the request to the team. No payment is taken here:
// the request is saved with the other enquiries and the team follows up.

import { useMemo, useState } from "react";
import HomeLink from "@/components/ui/HomeLink";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import InquiryError from "@/components/ui/InquiryError";
import { submitInquiry } from "@/lib/api/inquiry";
import { ADD_ON_SERVICES, PLAN_TIERS, calculateCheckoutPricing, formatINR, validatePromoCode } from "@/lib/data/pricing-data";

const headingClass = "text-[20px] font-semibold text-gray-900";
const labelClass = "block text-[14px] font-medium text-gray-900";
const inputClass =
  "mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-[15px] text-gray-900 transition-colors hover:border-gray-400 focus:border-[#F26522]";
const stepClass = "grid h-10 w-10 place-items-center text-gray-900 transition-colors hover:text-[#C2410C] disabled:text-gray-300";

const DETAILS = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone or WhatsApp", type: "tel", autoComplete: "tel", required: true },
  { name: "company", label: "Company (optional)", type: "text", autoComplete: "organization", required: false },
  { name: "city", label: "City (optional)", type: "text", autoComplete: "address-level2", required: false },
  { name: "gstin", label: "GSTIN (optional)", type: "text", autoComplete: "off", required: false },
];

interface PlanRequestFormProps {
  initialPlanId: string;
  initialIsAnnual: boolean;
  initialAddOnId?: string;
}

export default function PlanRequestForm({ initialPlanId, initialIsAnnual, initialAddOnId }: PlanRequestFormProps) {
  const [planId, setPlanId] = useState(initialPlanId);
  const [isAnnual, setIsAnnual] = useState(initialIsAnnual);
  const [addOns, setAddOns] = useState<Record<string, number>>(initialAddOnId ? { [initialAddOnId]: 1 } : {});
  const [codeInput, setCodeInput] = useState("");
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<{ error: string; details: string } | null>(null);
  const [saved, setSaved] = useState<{ refNumber: string; name: string } | null>(null);

  const pricing = useMemo(() => calculateCheckoutPricing(planId, isAnnual, addOns, code), [planId, isAnnual, addOns, code]);
  const codeCheck = code ? validatePromoCode(code, isAnnual) : null;
  const billing = isAnnual ? "12 months, billed yearly" : "1 month, billed monthly";

  const setQuantity = (id: string, quantity: number) =>
    setAddOns((current) => {
      const next = { ...current };
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return next;
    });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    setSubmitting(true);
    setFailure(null);

    const message = [
      `Plan: ${pricing.plan.name} (${billing}): ${formatINR(pricing.basePlanPrice)}`,
      ...pricing.addOnsBreakdown.map((item) => `${item.qty} x ${item.name}: ${formatINR(item.total)}`),
      pricing.appliedPromo && `Discount code ${pricing.appliedPromo.code}: -${formatINR(pricing.discount)}`,
      `GST (18%): ${formatINR(pricing.gst)}`,
      `Total: ${formatINR(pricing.total)}`,
      field("city") && `City: ${field("city")}`,
      field("gstin") && `GSTIN: ${field("gstin")}`,
      field("notes") && `Notes: ${field("notes")}`,
    ]
      .filter(Boolean)
      .join("\n");

    const result = await submitInquiry({
      name: field("name"),
      email: field("email"),
      phone: field("phone"),
      company: field("company"),
      service: `Plan request: ${pricing.plan.name}`,
      message,
      source: "Plan request page",
    });

    setSubmitting(false);
    if (result.ok) {
      setSaved({ refNumber: result.refNumber, name: field("name") });
      window.scrollTo({ top: 0 });
    } else {
      setFailure({ error: result.error, details: `Hi Builder's Central, I'm ${field("name")}. I'd like to request a plan.\n\n${message}` });
    }
  };

  if (saved) {
    return (
      <div role="status" className="section-container">
        <div className="mx-auto max-w-2xl py-10 text-center">
          <h1 className="text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            We have your request.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
            Thank you, {saved.name}. We&apos;ll contact you about {`the ${pricing.plan.name} plan`} to confirm the details and price. You haven&apos;t been charged.
          </p>
          <p className="mt-6 text-[15px] font-semibold text-gray-900">Reference: {saved.refNumber}</p>
          <HomeLink
            className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
          >
            Back to Home <ArrowRight className="h-4 w-4" />
          </HomeLink>
        </div>
      </div>
    );
  }

  return (
    <div className="section-container">
      <h1 className="font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">Choose your plan.</h1>
      <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
        Pick a plan and any extras, then send us the request. We&apos;ll confirm everything with you before you pay.
      </p>

      <form onSubmit={handleSubmit} className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14">
        <div className="space-y-14">
          {/* ── Plan ── */}
          <fieldset>
            <legend className={headingClass}>Plan</legend>
            <div className="mt-4 flex gap-6 text-[14px]">
              {[true, false].map((annual) => (
                <label key={String(annual)} className="flex cursor-pointer items-center gap-2 py-1 font-medium text-gray-900">
                  <input
                    type="radio"
                    name="billing"
                    checked={isAnnual === annual}
                    onChange={() => setIsAnnual(annual)}
                    className="h-4 w-4 accent-[#F26522]"
                  />
                  {annual ? "Billed yearly" : "Billed monthly"}
                </label>
              ))}
            </div>
            <div className="mt-4 border-t border-gray-200">
              {PLAN_TIERS.map((plan) => {
                const selected = plan.id === planId;
                return (
                  <div key={plan.id} className="border-b border-gray-200">
                    <label className="flex cursor-pointer items-start gap-4 py-5">
                      <input
                        type="radio"
                        name="plan"
                        checked={selected}
                        onChange={() => setPlanId(plan.id)}
                        className="mt-1.5 h-4 w-4 shrink-0 accent-[#F26522]"
                      />
                      <span className="flex-1">
                        <span className="block font-heading text-[27px] italic leading-tight text-gray-900">{plan.name}</span>
                        <span className="mt-1 block text-[14px] text-gray-600">{plan.subtitle}</span>
                      </span>
                      <span className="shrink-0 text-right tabular-nums">
                        <span className="block text-[17px] font-semibold text-gray-900">₹{isAnnual ? plan.priceAnnual : plan.priceMonthly}</span>
                        <span className="block text-[13px] text-gray-600">per month</span>
                      </span>
                    </label>
                    {selected && (
                      <ul className="grid gap-x-8 gap-y-2 pb-6 pl-8 text-[14px] leading-snug text-gray-600 sm:grid-cols-2">
                        {plan.features
                          .filter((feature) => feature.included)
                          .map((feature) => (
                            <li key={feature.name} className="flex gap-2.5">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F26522]" /> {feature.name}
                            </li>
                          ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* ── Extras ── */}
          <fieldset>
            <legend className={headingClass}>Extras (optional)</legend>
            <div className="mt-4 border-t border-gray-200">
              {ADD_ON_SERVICES.map((addOn) => {
                const quantity = addOns[addOn.id] ?? 0;
                return (
                  <div key={addOn.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-gray-200 py-4">
                    <label className="flex min-w-0 flex-1 basis-64 cursor-pointer items-start gap-4">
                      <input
                        type="checkbox"
                        checked={quantity > 0}
                        onChange={(event) => setQuantity(addOn.id, event.target.checked ? addOn.defaultQty : 0)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#F26522]"
                      />
                      <span>
                        <span className="block text-[15px] font-semibold text-gray-900">{addOn.name}</span>
                        <span className="mt-0.5 block text-[14px] text-gray-600">
                          {addOn.subtitle}. {addOn.priceLabel}.
                        </span>
                      </span>
                    </label>
                    {quantity > 0 && (
                      <div role="group" aria-label={`Quantity of ${addOn.name}`} className="ml-8 flex items-center rounded-xl border border-gray-300 bg-white sm:ml-0">
                        <button
                          type="button"
                          aria-label="One fewer"
                          disabled={quantity <= addOn.minQty}
                          onClick={() => setQuantity(addOn.id, quantity - 1)}
                          className={stepClass}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span aria-live="polite" className="w-7 text-center text-[15px] font-semibold tabular-nums text-gray-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="One more"
                          disabled={quantity >= addOn.maxQty}
                          onClick={() => setQuantity(addOn.id, quantity + 1)}
                          className={stepClass}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* ── Contact details ── */}
          <fieldset>
            <legend className={headingClass}>Your details</legend>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {DETAILS.map(({ label, ...input }) => (
                <label key={input.name} className={labelClass}>
                  {label}
                  <input {...input} className={inputClass} />
                </label>
              ))}
              <label className={`sm:col-span-2 ${labelClass}`}>
                Anything we should know? (optional)
                <textarea name="notes" rows={3} className={`resize-y ${inputClass}`} />
              </label>
            </div>
          </fieldset>
        </div>

        {/* ── Summary ── */}
        <aside aria-labelledby="summary-heading" className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 lg:sticky lg:top-24">
          <h2 id="summary-heading" className={headingClass}>
            Your request
          </h2>
          <dl className="mt-5 space-y-3 text-[14px] text-gray-600">
            <Row label={`${pricing.plan.name} plan, ${isAnnual ? "12 months" : "1 month"}`} value={formatINR(pricing.basePlanPrice)} />
            {pricing.addOnsBreakdown.map((item) => (
              <Row key={item.id} label={item.qty > 1 ? `${item.name} x ${item.qty}` : item.name} value={formatINR(item.total)} />
            ))}
            {pricing.discount > 0 && <Row label={`Code ${code}`} value={`-${formatINR(pricing.discount)}`} />}
            <Row label="GST (18%)" value={formatINR(pricing.gst)} />
            <div className="flex items-baseline justify-between gap-4 border-t border-gray-200 pt-4 text-gray-900">
              <dt className="text-[15px] font-semibold">Total</dt>
              <dd className="text-[20px] font-semibold tabular-nums">{formatINR(pricing.total)}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <label htmlFor="discount-code" className={labelClass}>
              Discount code
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="discount-code"
                value={codeInput}
                onChange={(event) => setCodeInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  setCode(codeInput.trim().toUpperCase());
                }}
                autoComplete="off"
                aria-describedby="discount-result"
                className={`!mt-0 min-w-0 ${inputClass}`}
              />
              <button
                type="button"
                onClick={() => setCode(codeInput.trim().toUpperCase())}
                className="rounded-xl border border-gray-300 px-4 text-[14px] font-semibold text-gray-900 transition-colors hover:border-gray-900"
              >
                Apply
              </button>
            </div>
            <p id="discount-result" aria-live="polite" className={`mt-2 text-[13px] ${codeCheck && !codeCheck.valid ? "text-red-700" : "text-gray-600"}`}>
              {codeCheck && (codeCheck.valid ? `${codeCheck.code} applied.` : codeCheck.errorMessage)}
            </p>
          </div>

          {failure && (
            <div className="mt-4">
              <InquiryError {...failure} />
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-black disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send Request"} {!submitting && <ArrowRight className="h-4 w-4" />}
          </button>
          <p className="mt-3 text-center text-[13px] text-gray-600">No payment is taken now.</p>
        </aside>
      </form>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt>{label}</dt>
      <dd className="shrink-0 font-medium tabular-nums text-gray-900">{value}</dd>
    </div>
  );
}
