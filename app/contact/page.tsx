import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import RequestForm, { ContactFields, Field, legendClass } from "@/components/ui/RequestForm";
import { CONTACT, WHATSAPP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask about 3D tours, virtual staging, drone footage, materials or a building project. Write to us, call, or message us on WhatsApp.",
};

const TOPICS = [
  "3D tours and floor plans",
  "Virtual staging",
  "Video and drone footage",
  "Property website and search",
  "A building project",
  "Joining as a professional or supplier",
  "Finance partnership",
  "A demo",
  "Something else",
];

/** Links from other pages say what the visitor came for, as in /contact?subject=supplier-onboarding. */
function topicFor(subject: string) {
  if (subject.endsWith("-demo")) return "A demo";
  if (subject === "virtual-staging") return "Virtual staging";
  if (subject === "supplier-onboarding") return "Joining as a professional or supplier";
  if (subject === "project-brief") return "A building project";
  if (subject === "finance-partnership") return "Finance partnership";
  return "";
}

const WAYS = [
  { label: "WhatsApp", value: "Start a chat", href: WHATSAPP.getUrl(WHATSAPP.defaultMessage) },
  { label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s+/g, "")}`, note: "Monday to Saturday, 10 am to 7 pm" },
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
];

const ELSEWHERE = [
  { label: "Services and pricing", href: "/services" },
  { label: "Common questions", href: "/how-it-works#faq" },
  { label: "Find a builder or designer", href: "/builders" },
];

type Props = { searchParams: Promise<{ subject?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const { subject } = await searchParams;

  return (
    <div className="min-h-screen bg-slate-50 pt-16 sm:pt-20">
      <Navbar />
      <main>
        <RequestForm
          title="Tell us what you're building."
          intro="Or what you're selling. Send a few details and we'll get back to you."
          service="Contact enquiry"
          source="Contact Page"
          opening="I have an enquiry."
          savedTitle="We have your message."
          savedText="We'll be in touch. Quote this reference if you message us on WhatsApp."
          submitLabel="Send Message"
          note="We reply by email or phone."
          back={{ label: "Back to Home", href: "/" }}
          beside={
            <aside aria-label="Other ways to reach us" className="lg:sticky lg:top-28">
              <dl className="border-t border-gray-200">
                {WAYS.map((way) => (
                  <div key={way.label} className="border-b border-gray-200 py-5">
                    <dt className="text-[14px] text-gray-600">{way.label}</dt>
                    <dd className="mt-1">
                      <a
                        href={way.href}
                        {...(way.label === "WhatsApp" && { target: "_blank", rel: "noopener noreferrer" })}
                        className="break-words text-[17px] font-semibold text-gray-900 underline decoration-[#F26522] decoration-2 underline-offset-4 transition-colors hover:text-[#C2410C]"
                      >
                        {way.value}
                      </a>
                      {way.note && <span className="mt-1.5 block text-[14px] text-gray-600">{way.note}</span>}
                    </dd>
                  </div>
                ))}
                <div className="border-b border-gray-200 py-5">
                  <dt className="text-[14px] text-gray-600">Offices</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-gray-900">Mumbai (BKC) and Gurugram (Cyber City)</dd>
                </div>
              </dl>
              <ul className="mt-6">
                {ELSEWHERE.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="group inline-flex items-center gap-2 py-2 text-[15px] font-semibold text-gray-900 transition-colors hover:text-[#C2410C]">
                      {link.label} <ArrowRight className="h-4 w-4 text-[#F26522] transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          }
        >
          <fieldset>
            <legend className={legendClass}>Your message</legend>
            <div className="mt-4 grid gap-5">
              <Field as="select" label="What is it about?" name="Topic" defaultValue={topicFor(String(subject ?? ""))} required>
                <option value="" disabled>
                  Choose a topic
                </option>
                {TOPICS.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </Field>
              <Field as="textarea" label="How can we help?" name="Message" required />
            </div>
          </fieldset>
          <ContactFields company="Company (optional)" phoneOptional />
        </RequestForm>
      </main>
    </div>
  );
}
