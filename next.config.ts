import type { NextConfig } from "next";

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' https://accounts.google.com https://apis.google.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' blob: data: https://images.unsplash.com https://*.googleusercontent.com;
  font-src 'self' data: https://fonts.gstatic.com;
  frame-src https://accounts.google.com;
  connect-src 'self' https://oauth2.googleapis.com https://accounts.google.com https://images.unsplash.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  block-all-mixed-content;
  upgrade-insecure-requests;
`;

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: ContentSecurityPolicy.replace(/\s{2,}/g, " ").trim(),
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/* Other addresses the furniture category pages have had. */
const stagingCategoryAliases = {
  sofas: "sofa",
  chairs: "chair",
  "dining-tables": "table|tables",
  cabinets: "storage",
  beds: "bed",
  lighting: "lamp",
  shelving: "shelf",
  "wall-decor": "art|painting|paintings",
  decor: "decorations|accents",
  living: "living-room|living-rooms",
  bedroom: "primary-bedroom|bedrooms",
  dining: "dining-room|dining-hall",
  office: "office-den|offices",
  kitchen: "kitchens",
  outdoor: "terrace|patio",
};

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  /* ─── Performance: enable gzip/Brotli compression ─── */
  compress: true,

  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      ...Object.entries(stagingCategoryAliases).map(([slug, aliases]) => ({
        source: `/virtual-staging/category/:alias(${aliases})`,
        destination: `/virtual-staging/category/${slug}`,
        permanent: true,
      })),
      {
        source: "/virtual-staging/furniture/cook-22-organic-linen-platform-bed",
        destination: "/virtual-staging/furniture/cook-22-cane-wardrobe-almirah",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      /* Security headers on all routes */
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      /* CDN cache: static assets (images, fonts, videos) — 1 year immutable */
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|mp4|webm|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
