import { Metadata } from "next";
import { properties } from "@/lib/data/properties";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

interface Props {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

/** Built ahead of time, one page per property. */
export const generateStaticParams = () => properties.map(({ id }) => ({ id: String(id) }));
export const dynamicParams = false; // Any other address is a 404

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return {
      title: "Property Listing",
      description: "Explore verified real estate properties with immersive 3D virtual tours.",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builderscentral.ai";
  const canonicalUrl = `${siteUrl}/property/${id}`;

  return {
    title: property.title,
    description: property.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${property.title} | Builder's Central`,
      description: property.description,
      url: canonicalUrl,
      images: [
        {
          url: property.image,
          width: 1200,
          height: 630,
          alt: property.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: property.title,
      description: property.description,
      images: [property.image],
    },
  };
}

export default async function PropertyLayout({ children, params }: Props) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builderscentral.ai";

  const propertySchema = property
    ? {
        "@context": "https://schema.org",
        "@type": "SingleFamilyResidence",
        name: property.title,
        description: property.description,
        image: property.image,
        address: {
          "@type": "PostalAddress",
          addressLocality: property.location,
        },
        offers: {
          "@type": "Offer",
          price: property.price.replace(/[^0-9.]/g, "") || "0",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      }
    : null;

  return (
    <>
      {property && (
        <>
          <BreadcrumbJsonLd
            items={[
              { name: "Home", url: `${siteUrl}` },
              {
                name: property.categorySlug.toUpperCase(),
                url: `${siteUrl}/category/${property.categorySlug}`,
              },
              { name: property.title, url: `${siteUrl}/property/${property.id}` },
            ]}
          />
          {propertySchema && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(propertySchema) }}
            />
          )}
        </>
      )}
      {children}
    </>
  );
}
