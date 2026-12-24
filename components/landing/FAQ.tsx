"use client";

// Questions and answers, on the home page and on How It Works. The same list feeds
// the FAQ data for search engines in app/layout.tsx.

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";
import { LANDING_FAQS } from "@/lib/data/faqData";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-16 border-t border-gray-200 py-20 sm:py-24">
      <div className="section-container">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,5fr)] lg:gap-14">
          {/* ── Heading, which stays in view beside the answers ── */}
          <div className="text-center lg:sticky lg:top-28 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F26522]/25 bg-[#F26522]/5 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F26522]">
              <MessageCircleQuestion className="h-3 w-3" /> FAQ
            </span>
            <h2
              id="faq-heading"
              className="mt-5 text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
            >
              Commercial and technical questions.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
              Delivery times, estimate accuracy, CRM embeds and licensing.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
            >
              Ask Something Else <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* ── Questions ── */}
          <div className="border-t border-gray-200">
            {LANDING_FAQS.map((faq, index) => {
              const open = index === openIndex;
              return (
                <div key={faq.question} className="border-b border-gray-200">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-semibold text-gray-900 sm:text-[18px]"
                    >
                      <span className="text-pretty">{faq.question}</span>
                      <Plus
                        className={`h-5 w-5 shrink-0 transition duration-300 group-hover:text-[#F26522] ${open ? "rotate-45 text-[#F26522]" : "text-gray-600"}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-answer-${index}`}
                    inert={!open}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl text-pretty pb-6 pr-8 text-[15px] leading-relaxed text-gray-600 sm:text-base">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
