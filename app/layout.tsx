import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// The fonts are kept in the project, cut down to the characters the site uses.
// Anything else (accented names, for example) comes from the larger Inter file, or the device.
const interBasic = localFont({
  src: "./fonts/inter-basic.woff2",
  variable: "--font-inter-basic",
  weight: "400 900",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20-7E, U+A0, U+A9, U+B0, U+B2-B3, U+B7, U+D7, U+E9, U+2013-2014, U+2018-2019, U+201C-201D, U+2022, U+2026" }],
});

const interRupee = localFont({
  src: "./fonts/inter-rupee.woff2",
  variable: "--font-inter-rupee",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

const interLatin = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter-latin",
  weight: "100 900",
  display: "swap",
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+A1-A8, U+AA-AF, U+B1, U+B4-B6, U+B8-D6, U+D8-E8, U+EA-FF, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-323, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212",
    },
  ],
});

// Headings are italic. The upright version is only used in the dashboard and sign-in pages.
const serifItalic = localFont({
  src: "./fonts/instrument-serif-italic.woff2",
  variable: "--font-serif-italic",
  weight: "400",
  style: "italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const serifUpright = localFont({
  src: "./fonts/instrument-serif.woff2",
  variable: "--font-serif-upright",
  weight: "400",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains",
  weight: "400",
  display: "swap",
  // Only small labels use it, and not on every page.
  preload: false,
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


import Footer from "@/components/landing/Footer";
import FooterSlot from "@/components/ui/FooterSlot";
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
      // The cookie notice marks this element before React starts.
      suppressHydrationWarning
      className={[interBasic, interRupee, interLatin, serifItalic, serifUpright, jetbrainsMono].map((font) => font.variable).join(" ")}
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
          <FooterSlot>
            <Footer />
          </FooterSlot>
        </AppProviders>
      </body>
    </html>
  );
}


