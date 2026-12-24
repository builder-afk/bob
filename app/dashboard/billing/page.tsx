import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { ADD_ON_SERVICES, PLAN_TIERS } from "@/lib/data/pricing-data";

export const metadata: Metadata = { title: "Billing" };

const cardClass = "rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8";
const headingClass = "font-heading text-2xl italic text-slate-900";

// No billing records are stored yet, so this page shows none. When a payment provider is
// connected, show the account's real plan and invoices here.
export default function BillingPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      <div>
        <h1 className="font-heading text-3xl italic text-slate-900 sm:text-4xl">Billing</h1>
        <p className="mt-1 text-[15px] text-slate-600">Request a plan or extras for your account.</p>
      </div>

      <section className={`flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between ${cardClass}`}>
        <div>
          <h2 className={headingClass}>No active plan yet</h2>
          <p className="mt-2 max-w-lg text-pretty text-[15px] leading-relaxed text-slate-600">
            Send us a plan request and we&apos;ll confirm the details and price with you. Already arranged a plan with us?{" "}
            <Link href="/contact" className="font-semibold text-slate-900 underline underline-offset-4 hover:text-[#C2410C]">
              Contact us
            </Link>{" "}
            about invoices or changes.
          </p>
        </div>
        <Link
          href="/checkout"
          className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
        >
          Request a Plan <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <section className={cardClass}>
        <h2 className={headingClass}>Plans</h2>
        <p className="mt-1 text-[14px] text-slate-600">Monthly prices when billed yearly, before GST.</p>
        <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
          {PLAN_TIERS.map((plan) => (
            <li key={plan.id}>
              <Link href={`/checkout?plan=${plan.id}`} className="group flex items-center gap-4 py-4">
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold text-slate-900 group-hover:text-[#C2410C]">{plan.name}</span>
                  <span className="block text-[14px] text-slate-600">{plan.subtitle}</span>
                </span>
                <span className="shrink-0 text-[15px] font-semibold tabular-nums text-slate-900">₹{plan.priceAnnual}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#C2410C]" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={cardClass}>
        <h2 className={headingClass}>Extras</h2>
        <p className="mt-1 text-[14px] text-slate-600">Added to a plan request. Prices before GST.</p>
        <ul className="mt-4 grid gap-x-10 border-t border-slate-200 md:grid-cols-2">
          {ADD_ON_SERVICES.map((addOn) => (
            <li key={addOn.id} className="border-b border-slate-200">
              <Link href={`/checkout?addon=${addOn.id}`} className="group flex items-center gap-4 py-4">
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold text-slate-900 group-hover:text-[#C2410C]">{addOn.name}</span>
                  <span className="block text-[14px] tabular-nums text-slate-600">{addOn.priceLabel}</span>
                </span>
                <Plus className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#C2410C]" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
