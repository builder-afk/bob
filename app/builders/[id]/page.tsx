import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Star } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import BuilderProjects from "@/components/builders/BuilderProjects";
import HouseDrawings from "@/components/builders/HouseDrawings";
import { WHATSAPP } from "@/lib/constants";
import { useBuilderStore, type Builder } from "@/store/useBuilderStore";

type Props = { params: Promise<{ id: string }> };

/** Built ahead of time, one page per professional. */
export const generateStaticParams = () => useBuilderStore.getState().builders.map(({ id }) => ({ id }));
export const dynamicParams = false; // Any other address is a 404

const findBuilder = async (params: Props["params"]) => useBuilderStore.getState().getBuilderById((await params).id);
const city = (builder: Builder) => builder.location.replace(", India", "");

const headingClass = "font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl";
const sectionClass = "mt-20 sm:mt-24";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const builder = await findBuilder(params);
  if (!builder) return {};
  return { title: `${builder.name}, ${builder.category} in ${city(builder)} | Builder's Central`, description: builder.bio };
}

function Actions({ builder }: { builder: Builder }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href={`/builders/${builder.id}/quote`}
        className="rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-black"
      >
        Request a Quote
      </Link>
      <a
        href={WHATSAPP.getUrl(`Hi Builder's Central, I'd like to talk about working with ${builder.name}, ${builder.company}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl border border-gray-300 px-6 py-3.5 text-[14px] font-semibold text-gray-900 transition-colors hover:border-gray-900"
      >
        WhatsApp Us
      </a>
    </div>
  );
}

export default async function BuilderProfilePage({ params }: Props) {
  const builder = await findBuilder(params);
  if (!builder) notFound();

  const facts = [
    { label: "Rating", value: `${builder.rating.toFixed(1)} from ${builder.reviewCount} reviews` },
    { label: "Experience", value: builder.experience },
    { label: "Projects", value: `${builder.completedProjects} completed` },
    { label: "Starting price", value: builder.startingPrice },
    { label: "Average rate", value: `${builder.avgPricePerSqft} per sq ft` },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 pt-24 font-body sm:pt-28">
      <Navbar />
      <main className="section-container">
        <Link href="/builders" className="inline-flex items-center gap-2 py-2 text-[14px] font-semibold text-gray-600 transition-colors hover:text-gray-900">
          <ArrowLeft className="h-4 w-4" /> All professionals
        </Link>

        {/* ── Introduction ── */}
        <div className="mt-4 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
          <div>
            <p className="text-[15px] text-gray-600">
              {builder.category} in {city(builder)}
            </p>
            <h1 className="mt-2 text-balance font-heading text-5xl italic leading-none tracking-tight text-gray-900 sm:text-6xl">
              {builder.name}
              {builder.verified && <BadgeCheck className="ml-3 inline h-6 w-6 text-[#F26522]" aria-label="Verified" />}
            </h1>
            {builder.company !== builder.name && <p className="mt-3 text-[17px] font-semibold text-gray-900">{builder.company}</p>}
            <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">{builder.tagline}.</p>
            <div className="mt-8">
              <Actions builder={builder} />
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-gray-200">
            <Image src={builder.coverImage} alt="" fill priority fetchPriority="high" sizes="(min-width: 1024px) 680px, 94vw" className="object-cover" />
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-gray-200 py-6 sm:grid-cols-3 lg:grid-cols-5">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-[13px] text-gray-600">{label}</dt>
              <dd className="mt-1 text-[15px] font-semibold text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>

        {/* ── About and services ── */}
        <section aria-labelledby="about-heading" className={`${sectionClass} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <h2 id="about-heading" className={headingClass}>
              About.
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">{builder.bio}</p>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-gray-600">
              <span className="font-semibold text-gray-900">Specialises in</span> {builder.specializations.join(", ")}
            </p>
          </div>
          <ul className="self-start border-t border-gray-200">
            {builder.services.map((service) => (
              <li key={service.id} className="border-b border-gray-200 py-4">
                <h3 className="text-[15px] font-semibold text-gray-900">{service.name}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-gray-600">{service.description}</p>
              </li>
            ))}
          </ul>
        </section>

        {builder.projects.length > 0 && (
          <section aria-labelledby="projects-heading" className={sectionClass}>
            <h2 id="projects-heading" className={headingClass}>
              Projects.
            </h2>
            <BuilderProjects projects={builder.projects} />
          </section>
        )}

        {builder.house && (
          <section aria-labelledby="house-heading" className={sectionClass}>
            <h2 id="house-heading" className={headingClass}>
              One house, drawn and finished.
            </h2>
            <HouseDrawings images={builder.house} />
          </section>
        )}

        {builder.reviews.length > 0 && (
          <section aria-labelledby="reviews-heading" className={sectionClass}>
            <h2 id="reviews-heading" className={headingClass}>
              What clients say.
            </h2>
            <ul className="mt-10 grid gap-x-16 border-t border-gray-200 md:grid-cols-2">
              {builder.reviews.map((review) => (
                <li key={review.id} className="border-b border-gray-200 py-7">
                  <p className="flex gap-0.5" role="img" aria-label={`${review.rating} out of 5`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} aria-hidden className={`h-3.5 w-3.5 ${i < review.rating ? "fill-[#F26522] text-[#F26522]" : "text-gray-300"}`} />
                    ))}
                  </p>
                  <blockquote className="mt-3 text-pretty text-base leading-relaxed text-gray-900">{review.review}</blockquote>
                  <p className="mt-3 text-[14px] text-gray-600">
                    {review.userName}, {review.projectType}, {review.date}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="contact-heading" className={`${sectionClass} flex flex-col gap-6 md:flex-row md:items-end md:justify-between`}>
          <div>
            <h2 id="contact-heading" className={headingClass}>
              Work with {builder.name}.
            </h2>
            <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-gray-600">Tell us about your project and we&apos;ll contact you to arrange it.</p>
          </div>
          <Actions builder={builder} />
        </section>
      </main>
    </div>
  );
}
