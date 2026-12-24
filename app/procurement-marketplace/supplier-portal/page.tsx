import type { Metadata } from "next";
import RequestForm, { ContactFields, Field, legendClass } from "@/components/ui/RequestForm";

export const metadata: Metadata = {
  title: "Become a Supplier",
  description: "Apply to sell building materials on the Material Marketplace.",
};

const PLANS = [
  { name: "Starter Merchant", fee: "Free", commission: "3% per order", text: "For neighbourhood shops and single-truck depots." },
  { name: "Pro Merchant", fee: "₹2,999 a month", commission: "2% per order", text: "For distributors and busy material traders." },
  { name: "Enterprise Wholesaler", fee: "₹9,999 a month", commission: "1.25% per order", text: "For mills, manufacturers and large yards." },
];

export default function SupplierApplicationPage() {
  return (
    <RequestForm
      title="Sell your materials here."
      intro="Tell us about your business and the plan you'd like. We'll check the details with you before anything goes live."
      service="Supplier application"
      source="Marketplace supplier page"
      opening="I'd like to become a supplier."
      savedTitle="We have your application."
      savedText="We'll contact you to check your details and set up your listing. You haven't been charged."
      submitLabel="Send Application"
    >
      <fieldset>
        <legend className={legendClass}>Plan</legend>
        <div className="mt-4 border-t border-gray-200">
          {PLANS.map((plan) => (
            <label key={plan.name} className="flex cursor-pointer items-start gap-4 border-b border-gray-200 py-5">
              <input
                type="radio"
                name="Plan"
                value={`${plan.name}, ${plan.fee}, ${plan.commission}`}
                defaultChecked={plan === PLANS[0]}
                className="mt-1.5 h-4 w-4 shrink-0 accent-[#F26522]"
              />
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[24px] italic leading-tight text-gray-900">{plan.name}</span>
                <span className="mt-1 block text-[14px] text-gray-600">{plan.text}</span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-[15px] font-semibold text-gray-900">{plan.fee}</span>
                <span className="block text-[13px] text-gray-600">{plan.commission}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={legendClass}>Your business</legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field as="select" label="Type of business" name="Business type">
            <option>Local shop</option>
            <option>Authorised distributor</option>
            <option>Wholesaler</option>
            <option>Manufacturer</option>
          </Field>
          <Field label="GSTIN" name="GSTIN" autoComplete="off" required />
          <Field wide label="Shop or yard address" name="Address" autoComplete="street-address" required />
          <Field wide as="textarea" label="What do you sell? (optional)" name="Sells" />
        </div>
      </fieldset>
      <ContactFields company="Business name" />
    </RequestForm>
  );
}
