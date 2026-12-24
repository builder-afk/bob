import Navbar from "@/components/landing/Navbar";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata = {
  title: "Refund & Cancellation Policy | Builder's Central",
  description: "Subscription terms, cancellation conditions, and refund policies for Builder's Central.",
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-[#faf5f0] min-h-screen flex flex-col font-sans text-[#50372b]">
      <Navbar />
      <div className="h-24 sm:h-28" />

      <main className="flex-grow px-5 sm:px-8 lg:px-12 max-w-4xl mx-auto w-full py-12">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { name: "Legal", url: "/terms" },
              { name: "Refund & Cancellation Policy", url: "/refund-policy" },
            ]}
          />
        </div>

        <h1 className="font-heading italic text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] mb-3">
          Refund &amp; Cancellation Policy
        </h1>
        <p className="text-xs font-mono text-[#50372b]/60 mb-8">
          Last Updated: October 2, 2026
        </p>

        <div className="prose prose-slate max-w-none space-y-8 text-sm leading-relaxed text-[#50372b]/85">
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">1. Subscription Cancellation</h2>
            <p>
              Builder&apos;s Central provides recurring SaaS subscriptions (Starter, Professional, Enterprise, and Growth Suites) billed on either a monthly or annual cycle.
            </p>
            <p className="mt-3">
              <strong>How to Cancel:</strong> You may cancel your active subscription at any time directly from your <strong>Account Settings &gt; Billing</strong> panel. Once cancelled, your subscription will remain active until the end of your current paid billing period, and no further recurring charges will be incurred.
            </p>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">2. Refund Conditions for Digital Services</h2>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>
                <strong>Cloud Renders, 3D Staging &amp; AI BOQ Exports:</strong> Because computing resources, GPU clusters, and downloadable architectural data are delivered immediately upon request, payments for completed 3D render jobs, custom blueprint conversions, and high-resolution CAD exports are non-refundable once processed.
              </li>
              <li>
                <strong>Monthly Subscriptions:</strong> Monthly subscription charges are non-refundable once billed. If you cancel mid-month, you will retain access until the month concludes without prorated refunds.
              </li>
              <li>
                <strong>Annual Plans:</strong> If you enrolled in an annual plan and request cancellation within seven (7) days of initial purchase without utilizing bulk export credits, you may request a refund minus standard processing fees by contacting billing support.
              </li>
            </ul>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">3. Defective Service &amp; SLA Credit Requests</h2>
            <p>
              If a technical platform failure prevents you from exporting purchased deliverables or rendering 3D tours, our engineering desk will investigate and provide platform credits or re-process your architectural assets at zero additional charge.
            </p>
            <p className="mt-3">
              To submit a billing inquiry or refund request, contact our commercial accounts desk:{" "}
              <a href="mailto:billing@builderscentral.ai" className="text-[#F26522] underline font-semibold">
                billing@builderscentral.ai
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
