// Site footer, on every page but the full-screen ones, through app/layout.tsx: a closing call to action,
// one link per destination, and the legal notices.

import Link from "next/link";
import HomeLink from "@/components/ui/HomeLink";
import { ArrowRight, MessageCircle } from "lucide-react";
import { CONTACT, WHATSAPP } from "@/lib/constants";

const COLUMNS = [
  {
    title: "Tools",
    links: [
      { label: "Virtual Staging", href: "/virtual-staging" },
      { label: "Room Visualizer", href: "/virtual-staging/room-visualizer" },
      { label: "Scope Explorer", href: "/scope-request" },
    ],
  },
  {
    title: "Network",
    links: [
      { label: "Builders & Pros", href: "/builders" },
      { label: "Material Marketplace", href: "/procurement-marketplace" },
      { label: "Join as a professional", href: "/auth/signup" },
    ],
  },
  {
    title: "Who it's for",
    links: [
      { label: "Owners and developers", href: "/niche/owners" },
      { label: "Contractors", href: "/niche/contractors" },
      { label: "Architects", href: "/niche/architects" },
      { label: "Suppliers", href: "/niche/suppliers" },
      { label: "Construction finance", href: "/niche/finance" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Services", href: "/services" },
      { label: "Pricing", href: "/services#pricing" },
      { label: "FAQ", href: "/how-it-works#faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const LEGAL = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Refunds", href: "/refund-policy" },
];

const STANDARDS = [
  "CPWD DSR 2023 rates",
  "IS 1200 measurement",
  "Two-way NDA",
  "DGCA-certified drone pilots",
  "Direct mill sourcing",
];

const linkClass = "text-gray-600 transition-colors hover:text-[#C2410C]";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-slate-50 font-body">
      <div className="section-container">
        {/* ── Closing call to action ── */}
        <div className="grid items-end gap-8 py-20 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-14">
          <h2 className="text-balance text-center font-heading text-5xl italic leading-[1] tracking-tight text-gray-900 sm:text-6xl lg:text-left lg:text-7xl">
            From first drawing to final sale.
          </h2>
          <div className="text-center lg:text-left">
            <p className="mx-auto max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
              Cost estimates, virtual staging, 3D tours and materials, all in one place.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link prefetch={false}
                href="/scope-request"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
              >
                Explore Project Scopes <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={WHATSAPP.getUrl(WHATSAPP.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-gray-300 px-6 py-3.5 text-[14px] font-semibold text-gray-900 transition-colors hover:border-gray-900"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* ── Contact details and links ── */}
        <div className="grid gap-12 border-t border-gray-200 py-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <HomeLink className="font-heading text-[27px] italic leading-none text-gray-900">
              {CONTACT.name}
            </HomeLink>
            <address className="mt-5 space-y-2 text-[14px] not-italic leading-relaxed">
              <a href={`mailto:${CONTACT.email}`} className={`block break-all ${linkClass}`}>
                {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className={`block ${linkClass}`}>
                {CONTACT.phone}
              </a>
              <span className="block text-gray-600">Mumbai (BKC) and Gurugram (Cyber City), India</span>
            </address>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-[14px] font-semibold text-gray-900">{column.title}</h3>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link prefetch={false} href={link.href} className={`block py-1.5 text-[14px] ${linkClass}`}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <ul aria-label="Standards we work to" className="flex flex-wrap gap-x-8 gap-y-2 border-t border-gray-200 py-6 text-[13px] font-medium text-gray-900">
          {STANDARDS.map((standard) => (
            <li key={standard}>{standard}</li>
          ))}
        </ul>

        {/* ── Legal ── */}
        <div className="border-t border-gray-200 pb-24 pt-6 text-[13px] text-gray-600 sm:pb-12">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <p>
              © {new Date().getFullYear()} {CONTACT.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {LEGAL.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className={`block py-1 ${linkClass}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 grid gap-5 text-[12px] leading-relaxed lg:grid-cols-2 lg:gap-14">
            <p>
              <strong className="font-semibold text-gray-900">Trademark notice.</strong> All brand names, trade names, and logos (including Tata, JSW,
              UltraTech, WhatsApp, and Reddit) referenced on this platform are trademarks or registered trademarks of their respective owners. Their
              mention is strictly nominative for informational purposes and does not imply affiliation, sponsorship, or official commercial endorsement.
            </p>
            <p>
              <strong className="font-semibold text-gray-900">Real estate and RERA notice.</strong>{" "}
              Builder&apos;s Central is a digital property
              marketing and visualization platform. Real estate project details, prices, and specifications are displayed based on data provided by
              participating developers. Prospective buyers must independently verify developer RERA registration certificates on official state portals
              (e.g. MahaRERA) prior to entering transactions. Preliminary AI quantity surveying and BOQ calculations are conceptual estimates and do not
              substitute for licensed civil engineering drawings.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
