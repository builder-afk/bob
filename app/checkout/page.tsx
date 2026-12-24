import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import PlanRequestForm from "@/components/checkout/PlanRequestForm";
import { ADD_ON_SERVICES, PLAN_TIERS } from "@/lib/data/pricing-data";

export const metadata: Metadata = {
  title: "Request a Plan",
  description: "Choose a Builder's Central plan and any extras, and send us a request. No payment is taken on this page.",
};

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/** Links can preselect a choice: /checkout?plan=pro&billing=monthly&addon=addon_drone_shoot */
export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const plan = PLAN_TIERS.find((p) => p.id === first(params.plan)) ?? PLAN_TIERS.find((p) => p.id === "growth")!;
  const addOn = ADD_ON_SERVICES.find((a) => a.id === first(params.addon));

  return (
    <div className="min-h-screen bg-slate-50 font-body">
      <Navbar />
      <main className="pb-24 pt-28 sm:pt-32">
        <PlanRequestForm
          key={`${plan.id}-${addOn?.id}`}
          initialPlanId={plan.id}
          initialIsAnnual={first(params.billing) !== "monthly"}
          initialAddOnId={addOn?.id}
        />
      </main>
    </div>
  );
}
