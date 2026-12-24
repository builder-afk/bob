import { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Verified Builders & Construction Professionals Directory",
  description:
    "Find verified contractors, architects, and builders across India by city, starting price and experience, and compare them side by side.",
  alternates: {
    canonical: "/builders",
  },
  openGraph: {
    title: "Verified Builders & Construction Professionals | Builder's Central",
    description:
      "Find verified contractors, architects, and builders across India by city, starting price and experience.",
    url: "/builders",
    type: "website",
  },
};

export default function BuildersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builderscentral.ai";

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${siteUrl}` },
          { name: "Builders & Pros", url: `${siteUrl}/builders` },
        ]}
      />
      {children}
    </>
  );
}
