import { Metadata } from "next";
import { getNicheBySlug, NICHE_PAGES } from "@/lib/data/nichePageData";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

interface Props {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

/** Built ahead of time, one page per niche. */
export const generateStaticParams = () => Object.keys(NICHE_PAGES).map((slug) => ({ slug }));
export const dynamicParams = false; // Any other address is a 404

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const niche = getNicheBySlug(slug);

  if (!niche) {
    return {
      title: "Industry Solutions",
      description: "Explore tailored construction marketing solutions for builders, architects, and suppliers.",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builderscentral.ai";
  const canonicalUrl = `${siteUrl}/niche/${slug}`;

  return {
    title: `${niche.title} Solutions`,
    description: niche.heroDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${niche.title} | Builder's Central`,
      description: niche.heroDescription,
      url: canonicalUrl,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${niche.title} | Builder's Central`,
      description: niche.heroDescription,
    },
  };
}

export default async function NicheLayout({ children, params }: Props) {
  const { slug } = await params;
  const niche = getNicheBySlug(slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builderscentral.ai";

  return (
    <>
      {niche && (
        <BreadcrumbJsonLd
          items={[
            { name: "Home", url: `${siteUrl}` },
            { name: "Solutions", url: `${siteUrl}/services` },
            { name: niche.title, url: `${siteUrl}/niche/${slug}` },
          ]}
        />
      )}
      {children}
    </>
  );
}
