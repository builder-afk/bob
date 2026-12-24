import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import LastUpdated from "@/components/ui/LastUpdated";

export const metadata = {
  title: "Privacy Policy | Builder's Central",
  description: "Privacy Policy and Data Protection practices for Builder's Central.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#faf5f0] min-h-screen flex flex-col font-sans text-[#50372b]">
      <Navbar />
      <div className="h-24 sm:h-28" />

      <main className="flex-grow px-5 sm:px-8 lg:px-12 max-w-4xl mx-auto w-full py-12">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { name: "Legal", url: "/terms" },
              { name: "Privacy Policy", url: "/privacy" },
            ]}
          />
        </div>

        <h1 className="font-heading italic text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] mb-3">
          Privacy Policy
        </h1>
        <div className="mb-8">
          <LastUpdated date="2026-10-02" author="Builder's Central Legal & Compliance Desk" />
        </div>

        <div className="prose prose-slate max-w-none space-y-8 text-sm leading-relaxed text-[#50372b]/85">
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">1. Introduction & Overview</h2>
            <p>
              Builder&apos;s Central Technologies (&quot;Builder&apos;s Central&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting the privacy of architects, contractors, builders, real estate developers, and individual property buyers who utilize our digital marketing, 3D visualization, and AI quantity surveying infrastructure.
            </p>
            <p className="mt-3">
              This Privacy Policy explains what personal and commercial data we collect, why we collect it, how it is processed and secured, and your legal rights under applicable privacy legislation, including the **Digital Personal Data Protection Act, 2023 (India)**, the **General Data Protection Regulation (GDPR / EU & UK)**, and the **California Consumer Privacy Act (CCPA/CPRA)**.
            </p>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>
                <strong>Account Credentials:</strong> Full name, professional email address, organization/firm name, hashed password, professional role (Architect, Builder, Contractor, User), and Google OAuth identifiers.
              </li>
              <li>
                <strong>Project & CAD Blueprint Data:</strong> Architectural drawings, PDF plan sheets, plot dimensions, building specifications, room dimensions, and material takeoff requirements uploaded to our AI estimation tools.
              </li>
              <li>
                <strong>Commercial Billing Data:</strong> Transaction identifiers, billing contact name, business phone number, GSTIN number (for registered Indian entities), billing address, and subscription tier selection. Payment card details are tokenized directly through accredited payment gateways and are never stored on our servers.
              </li>
              <li>
                <strong>Communications & Leads:</strong> Messages, tour booking requests, contact inquiries, and communication preferences submitted through sales or support forms.
              </li>
              <li>
                <strong>Device & Network Data:</strong> Anonymized IP addresses, browser user agent, referring URLs, and strictly necessary session authentication cookies (`bc_access_token`, `bc_refresh_token`).
              </li>
            </ul>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">3. How We Use Your Data & Legal Basis</h2>
            <p>We process your data strictly on the following lawful bases:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li><strong>To Provide Contracted Services:</strong> Generating automated Bill of Quantities (BOQ), rendering 3D virtual staging scenes, hosting builder directories, and maintaining your workspace account.</li>
              <li><strong>Billing & Invoicing:</strong> Generating compliant tax invoices, processing subscription renewals, and meeting statutory tax record-keeping requirements.</li>
              <li><strong>Security & Authentication:</strong> Verifying identity via secure session cookies, preventing brute-force attacks via IP rate limiting, and protecting enterprise workspaces.</li>
            </ul>
            <p className="mt-3 font-semibold text-[#171717]">
              We do NOT sell personal data, commercial CAD blueprints, or builder pricing spreadsheets to third-party data brokers or advertisers.
            </p>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">4. Cookies & Tracking Technologies</h2>
            <p>
              Builder&apos;s Central utilizes strictly necessary `httpOnly` session cookies to authenticate logged-in users and secure workspace state. These cookies do not track cross-site activity. Detailed information is available in our dedicated <Link href="/cookies" className="text-[#F26522] underline font-semibold">Cookie Policy</Link>.
            </p>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">5. User Rights (Access, Correction & Deletion)</h2>
            <p>
              Depending on your jurisdiction, you hold statutory rights regarding your personal data:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li><strong>Right of Access & Portability:</strong> Request a copy of the personal information we hold concerning your account.</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate contact, company, or profile information.</li>
              <li><strong>Right to Erasure (&quot;Right to be Forgotten&quot;):</strong> Request permanent deletion of your account and personal records, subject to statutory tax and financial retention laws.</li>
            </ul>
            <p className="mt-4">
              To exercise these rights, submit a written request to our Data Protection Officer at:{" "}
              <a href="mailto:privacy@builderscentral.ai" className="text-[#F26522] font-semibold underline">
                privacy@builderscentral.ai
              </a>
              . We respond to all verified requests within 30 days.
            </p>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">6. Contact & Grievance Redressal</h2>
            <p>
              For privacy inquiries, security questions, or statutory grievances:
            </p>
            <div className="mt-2 text-xs font-mono bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p>Builder&apos;s Central Technologies Pvt. Ltd.</p>
              <p>Attn: Grievance Officer / Data Protection Lead</p>
              <p>Email: legal@builderscentral.ai</p>
              <p>Registered Office: Mumbai, Maharashtra, India</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
