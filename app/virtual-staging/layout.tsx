import { Metadata } from "next";
import { BreadcrumbJsonLd, SoftwareAppJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Virtual Staging",
  description:
    "See empty rooms furnished in different styles, compare before and after, and shop furniture to match.",
  alternates: {
    canonical: "/virtual-staging",
  },
  openGraph: {
    title: "Virtual Staging | Builder's Central",
    description:
      "See empty rooms furnished in different styles, compare before and after, and shop furniture to match.",
    url: "/virtual-staging",
    type: "website",
  },
};

export default function VirtualStagingLayout({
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
          { name: "Virtual Staging", url: `${siteUrl}/virtual-staging` },
        ]}
      />
      <SoftwareAppJsonLd
        name="Virtual Staging"
        description="Empty rooms furnished in different styles, with before and after views and a furniture catalogue."
        url={`${siteUrl}/virtual-staging`}
        applicationCategory="DesignApplication"
      />
      {children}
    </>
  );
}
