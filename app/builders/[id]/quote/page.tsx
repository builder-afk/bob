import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/landing/Navbar";
import RequestForm, { ContactFields, Field, legendClass } from "@/components/ui/RequestForm";
import { useBuilderStore } from "@/store/useBuilderStore";

const PROJECT_TYPES = ["Villa or independent house", "Apartment", "Commercial space", "Interior design", "Renovation", "Something else"];
const BUDGETS = ["Not sure yet", "Under ₹10L", "₹10L to ₹25L", "₹25L to ₹50L", "₹50L to ₹1Cr", "Above ₹1Cr"];
const STARTS = ["Within 3 months", "In 3 to 6 months", "In 6 to 12 months", "More than a year away"];

type Props = { params: Promise<{ id: string }> };

/** Built ahead of time, one page per professional. */
export const generateStaticParams = () => useBuilderStore.getState().builders.map(({ id }) => ({ id }));
export const dynamicParams = false; // Any other address is a 404

const findBuilder = async (params: Props["params"]) => useBuilderStore.getState().getBuilderById((await params).id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const builder = await findBuilder(params);
  return { title: `Request a Quote${builder ? ` from ${builder.name}` : ""} | Builder's Central` };
}

export default async function BuilderQuotePage({ params }: Props) {
  const builder = await findBuilder(params);
  if (!builder) notFound();

  return (
    <div className="min-h-screen bg-slate-50 pt-16 sm:pt-20">
      <Navbar />
      <main>
        <RequestForm
          title={`Request a quote from ${builder.name}.`}
          intro="Tell us about the project. We'll contact you to go over the details and the price."
          service={`Builder quote: ${builder.name}`}
          source="Builder profile quote form"
          opening={`I'd like a quote from ${builder.name}, ${builder.company}.`}
          lines={[`Professional: ${builder.name}, ${builder.company} (${builder.category})`]}
          savedTitle="We have your request."
          savedText={`We'll contact you about your project with ${builder.name}. You can send drawings or photos then.`}
          submitLabel="Send Request"
          back={{ label: "Back to Profile", href: `/builders/${builder.id}` }}
        >
          <fieldset>
            <legend className={legendClass}>Your project</legend>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {[
                { label: "Type of project", name: "Project type", options: PROJECT_TYPES },
                { label: "Budget", name: "Budget", options: BUDGETS },
                { label: "When would you like to start?", name: "Start", options: STARTS },
              ].map(({ label, name, options }) => (
                <Field key={name} as="select" label={label} name={name}>
                  {options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </Field>
              ))}
              <Field label="City or area of the site" name="Site" autoComplete="address-level2" required />
              <Field as="textarea" wide label="Anything we should know? (optional)" name="Notes" />
            </div>
          </fieldset>
          <ContactFields company="Company (optional)" />
        </RequestForm>
      </main>
    </div>
  );
}
