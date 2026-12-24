import type { Metadata } from "next";
import RequestForm, { ContactFields, Field, legendClass } from "@/components/ui/RequestForm";
import { PRODUCTS, SUPPLIERS } from "@/lib/procurement/data";

export const metadata: Metadata = {
  title: "Request Material Quotes",
  description: "Tell us which building materials you need, how much and where, and we'll come back to you with quotes.",
};

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/** Links can fill in a choice: /rfq?product=prod-001&quantity=200 or /rfq?supplier=sup-001 */
export default async function QuoteRequestPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const product = PRODUCTS.find((p) => p.id === first(params.product));
  const supplier = SUPPLIERS.find((s) => s.id === first(params.supplier));
  const quantity = Number(first(params.quantity));
  const materials = product && `${product.name}${quantity > 0 ? `, ${quantity} ${product.unit}` : ""}`;

  return (
    <RequestForm
      key={`${product?.id}-${quantity}-${supplier?.id}`}
      title="Request quotes."
      intro="List what you need and where it's going. We'll come back to you with prices."
      service="Material quote request"
      source="Marketplace quote page"
      opening="I'd like quotes for these materials."
      savedTitle="We have your request."
      savedText="We'll contact you about prices and delivery. Nothing has been ordered yet."
      submitLabel="Send Request"
    >
      <fieldset>
        <legend className={legendClass}>What you need</legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field as="textarea" wide label="Materials and quantities" name="Materials" defaultValue={materials} required />
          <Field label="Delivery address" name="Deliver to" autoComplete="street-address" required />
          <Field label="Needed by" name="Needed by" type="date" required />
          <Field wide label="Preferred supplier (optional)" name="Preferred supplier" defaultValue={supplier?.name} />
        </div>
      </fieldset>
      <ContactFields company="Company (optional)" />
    </RequestForm>
  );
}
