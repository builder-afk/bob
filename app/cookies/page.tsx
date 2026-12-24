import Navbar from "@/components/landing/Navbar";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata = {
  title: "Cookie Policy | Builder's Central",
  description: "Explanation of session cookies and technical storage mechanisms used by Builder's Central.",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-[#faf5f0] min-h-screen flex flex-col font-sans text-[#50372b]">
      <Navbar />
      <div className="h-24 sm:h-28" />

      <main className="flex-grow px-5 sm:px-8 lg:px-12 max-w-4xl mx-auto w-full py-12">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { name: "Legal", url: "/terms" },
              { name: "Cookie Policy", url: "/cookies" },
            ]}
          />
        </div>

        <h1 className="font-heading italic text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] mb-3">
          Cookie Policy
        </h1>
        <p className="text-xs font-mono text-[#50372b]/60 mb-8">
          Last Updated: October 2, 2026
        </p>

        <div className="prose prose-slate max-w-none space-y-8 text-sm leading-relaxed text-[#50372b]/85">
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">1. What Are Cookies?</h2>
            <p>
              Cookies are small alphanumeric text files stored on your computer or mobile device when you access web services. They are widely used to maintain security, authenticate user sessions, and remember preferences across page visits.
            </p>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">2. Cookies We Use & Purpose</h2>
            <p>
              Builder&apos;s Central currently relies exclusively on <strong>Strictly Necessary Technical Cookies</strong>. Under the EU ePrivacy Directive (Article 5(3)) and GDPR, strictly necessary cookies are exempt from prior opt-in consent because they are essential to deliver the authenticated services you explicitly request.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-100 text-slate-700 uppercase font-mono">
                  <tr>
                    <th className="p-3">Cookie Name</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Duration</th>
                    <th className="p-3">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#F26522]">bc_access_token</td>
                    <td className="p-3">Strictly Necessary (httpOnly, Secure, SameSite=Lax)</td>
                    <td className="p-3">15 Minutes</td>
                    <td className="p-3">Authenticates your active user session and role permissions.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#F26522]">bc_refresh_token</td>
                    <td className="p-3">Strictly Necessary (httpOnly, Secure, SameSite=Lax)</td>
                    <td className="p-3">7 Days</td>
                    <td className="p-3">Enables seamless session renewal without requiring repeated credentials entry. Restricted to `/api/v1/auth`.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#50372b]/10 shadow-xs">
            <h2 className="text-xl font-bold text-[#171717] mb-3">3. Managing & Disabling Cookies</h2>
            <p>
              You can control or block cookies through your browser settings (Chrome, Firefox, Safari, Edge). However, because `bc_access_token` is essential for platform security and workspace authentication, disabling cookies will prevent you from signing in or saving custom architectural projects.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
