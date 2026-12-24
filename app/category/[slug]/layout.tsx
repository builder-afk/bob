import { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

interface Props {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

const CATEGORY_META: Record<string, { title: string; description: string }> = {
  buy: {
    title: "Buy Properties & Homes",
    description: "Browse verified residential flats, luxury villas, and homes with immersive 3D virtual tours.",
  },
  rent: {
    title: "Rent Homes & Apartments",
    description: "Explore verified rental apartments, villas, and shared living spaces with 360° virtual inspections.",
  },
  invest: {
    title: "Real Estate Investment Opportunities",
    description: "Discover high-yield real estate investment opportunities with comprehensive ROI and market analytics.",
  },
  sell: {
    title: "List & Sell Your Property",
    description: "Showcase and sell your property with 3D virtual walkthroughs, professional drone videos, and AI valuation.",
  },
  plots: {
    title: "Residential & Commercial Land Plots",
    description: "Find verified plots and land parcels with legal transparency, zoning insights, and drone coverage.",
  },
  pg: {
    title: "Co-Living, Hostels & PG Spaces",
    description: "Comfortable, community-centric co-living spaces and hostels with transparent amenities and virtual tours.",
  },
  commercial: {
    title: "Commercial Real Estate & Office Spaces",
    description: "Premium retail shops, modern office spaces, and commercial buildings for forward-thinking businesses.",
  },
};

/** Built ahead of time, one page per category. */
export const generateStaticParams = () => Object.keys(CATEGORY_META).map((slug) => ({ slug }));
export const dynamicParams = false; // Any other address is a 404

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = CATEGORY_META[slug] || {
    title: `${slug.charAt(0).toUpperCase() + slug.slice(1)} Properties`,
    description: "Explore properties and real estate listings with 3D virtual walkthroughs on Builder's Central.",
  };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builderscentral.ai";
  const canonicalUrl = `${siteUrl}/category/${slug}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${meta.title} | Builder's Central`,
      description: meta.description,
      url: canonicalUrl,
      type: "website",
    },
  };
}

export default async function CategoryLayout({ children, params }: Props) {
  const { slug } = await params;
  const meta = CATEGORY_META[slug];
  const title = meta?.title || slug;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builderscentral.ai";

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${siteUrl}` },
          { name: "Explore", url: `${siteUrl}/explore` },
          { name: title, url: `${siteUrl}/category/${slug}` },
        ]}
      />
      {children}
    </>
  );
}
