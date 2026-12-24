import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builderscentral.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Builder's Central: Property Marketing Infrastructure & Cost Engine",
    template: "%s | Builder's Central",
  },
  description:
    "3D property tours, virtual staging, drone content, interactive floor plans, and analytics dashboards. The complete digital marketing toolkit for builders and real estate developers.",
  keywords: [
    "property marketing",
    "3D property tour",
    "virtual property tour",
    "real estate marketing",
    "builder marketing",
    "property visualization",
    "virtual staging",
    "drone property video",
    "real estate technology",
  ],
  openGraph: {
    title: "Builder's Central: Property Marketing Infrastructure",
    description:
      "3D tours, virtual staging, drone content, and analytics. The complete digital marketing toolkit for builders.",
    siteName: "Builder's Central",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Builder's Central: Property Marketing Infrastructure",
    description:
      "3D tours, virtual staging, drone content, and analytics. The complete digital marketing toolkit for builders.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
    },
  },
};


import Footer from "@/components/ui/Footer";
import AppProviders from "@/components/ui/AppProviders";
import { OrganizationJsonLd, WebsiteJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";
import { LANDING_FAQS } from "@/lib/data/faqData";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <OrganizationJsonLd />
        <WebsiteJsonLd />
        <FAQJsonLd faqs={LANDING_FAQS} />
      </head>
      <body className="min-h-screen noise-overlay">
        {/* Accessible Skip to Content Link */}
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>

        <AppProviders>
          {children}
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}


