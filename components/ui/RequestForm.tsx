"use client";

// The shared form behind the contact page, builder quotes, material quotes and orders, and supplier
// applications. It confirms only once the request is saved, and takes no payment.

import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InquiryError from "@/components/ui/InquiryError";
import { submitInquiry } from "@/lib/api/inquiry";

export const legendClass = "text-[20px] font-semibold text-gray-900";
const headingClass = "text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl";
const inputClass =
  "mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-[15px] text-gray-900 transition-colors hover:border-gray-400 focus:border-[#F26522]";

/** These have their own database columns. Every other field goes in the message as "name: value". */
const CONTACT_FIELDS = ["name", "email", "phone", "company"];

type FieldProps = { label: string; wide?: boolean } & (
  | ({ as?: "input" } & ComponentPropsWithoutRef<"input">)
  | ({ as: "textarea" } & ComponentPropsWithoutRef<"textarea">)
  | ({ as: "select" } & ComponentPropsWithoutRef<"select">)
);

export function Field({ label, wide, ...field }: FieldProps) {
  let control: ReactNode;
  if (field.as === "textarea") {
    const { as: Tag, ...props } = field;
    control = <Tag rows={4} {...props} className={`resize-y ${inputClass}`} />;
  } else if (field.as === "select") {
    const { as: Tag, ...props } = field;
    control = <Tag {...props} className={inputClass} />;
  } else {
    const { as: Tag = "input", ...props } = field;
    control = <Tag {...props} className={inputClass} />;
  }
  return (
    <label className={`block text-[14px] font-medium text-gray-900 ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      {control}
    </label>
  );
}

export function ContactFields({ company, phoneOptional }: { company: string; phoneOptional?: boolean }) {
  return (
    <fieldset>
      <legend className={legendClass}>Your details</legend>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required />
        <Field label={company} name="company" autoComplete="organization" required={!company.includes("optional")} />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label={`Phone or WhatsApp${phoneOptional ? " (optional)" : ""}`} name="phone" type="tel" autoComplete="tel" required={!phoneOptional} />
      </div>
    </fieldset>
  );
}

interface RequestFormProps {
  title: string;
  intro: string;
  /** Saved with the request, so the team can tell the kinds apart. A "Topic" field replaces it. */
  service: string;
  source: string;
  /** Opens the WhatsApp message offered when saving fails. */
  opening: string;
  savedTitle: string;
  savedText: string;
  submitLabel: string;
  /** Lines added to the message ahead of the fields. */
  lines?: string[];
  onSaved?: () => void;
  /** Where the confirmation leads. */
  back?: { label: string; href: string };
  /** The line under the button. */
  note?: string;
  /** A summary card that holds the send button. */
  aside?: ReactNode;
  /** Other content beside the form. */
  beside?: ReactNode;
  children: ReactNode;
}

const MARKETPLACE = { label: "Back to Marketplace", href: "/procurement-marketplace" };

export default function RequestForm({ back = MARKETPLACE, note = "No payment is taken now.", ...props }: RequestFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<{ error: string; details: string } | null>(null);
  const [refNumber, setRefNumber] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const fields = [...new FormData(event.currentTarget)].map(([name, value]) => [name, String(value).trim()] as const);
    const field = (name: string) => fields.find(([key]) => key === name)?.[1] ?? "";
    const message = [
      ...(props.lines ?? []),
      ...fields.filter(([name, value]) => value && !CONTACT_FIELDS.includes(name)).map(([name, value]) => `${name}: ${value}`),
    ].join("\n");

    setSubmitting(true);
    setFailure(null);
    const result = await submitInquiry({
      name: field("name"),
      email: field("email"),
      phone: field("phone"),
      company: field("company"),
      service: field("Topic") || props.service,
      source: props.source,
      message,
    });
    setSubmitting(false);

    if (result.ok) {
      setRefNumber(result.refNumber);
      window.scrollTo({ top: 0 });
      props.onSaved?.();
    } else {
      const from = [field("name"), field("company")].filter(Boolean).join(", ");
      setFailure({
        error: result.error,
        details: `Hi Builder's Central, I'm ${from}. ${props.opening}\n\n${message}\n${field("phone") && `\nPhone: ${field("phone")}`}\nEmail: ${field("email")}`,
      });
    }
  };

  if (refNumber) {
    return (
      <div role="status" className="mx-auto max-w-2xl px-4 py-20 text-center font-body sm:px-6">
        <h1 className={headingClass}>{props.savedTitle}</h1>
        <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-gray-600">{props.savedText}</p>
        <p className="mt-6 text-[15px] font-semibold text-gray-900">Reference: {refNumber}</p>
        <Link
          href={back.href}
          className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
        >
          {back.label} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const send = (
    <div>
      {failure && (
        <div className="mb-4">
          <InquiryError {...failure} />
        </div>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-black disabled:opacity-60"
      >
        {submitting ? "Sending..." : props.submitLabel} {!submitting && <ArrowRight className="h-4 w-4" />}
      </button>
      <p className="mt-3 text-center text-[13px] text-gray-600">{note}</p>
    </div>
  );

  const form = (
    <div className={props.beside ? "" : `mx-auto px-4 pb-24 pt-10 font-body sm:px-6 ${props.aside ? "max-w-6xl" : "max-w-3xl"}`}>
      <h1 className={headingClass}>{props.title}</h1>
      <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-gray-600">{props.intro}</p>
      <form
        onSubmit={handleSubmit}
        className={`mt-10 grid items-start gap-12 ${props.aside ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]" : ""}`}
      >
        <div className="min-w-0 space-y-12">
          {props.children}
          {!props.aside && send}
        </div>
        {props.aside && (
          <aside className="rounded-2xl border border-gray-200 bg-white p-6 lg:sticky lg:top-36">
            {props.aside}
            <div className="mt-6">{send}</div>
          </aside>
        )}
      </form>
    </div>
  );

  if (!props.beside) return form;
  return (
    <div className="section-container font-body">
      <div className="grid items-start gap-16 pb-24 pt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        {form}
        {props.beside}
      </div>
    </div>
  );
}
