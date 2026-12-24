import type { NextConfig } from "next";

/** Optional CDN for the JavaScript, CSS and fonts, for example https://cdn.example.com. Read at build time. */
const CDN = process.env.CDN_URL?.replace(/\/+$/, "") || "";

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' ${CDN} 'unsafe-eval' 'unsafe-inline' https://accounts.google.com https://apis.google.com;
  style-src 'self' ${CDN} 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' ${CDN} blob: data: https://images.unsplash.com https://*.googleusercontent.com;
  font-src 'self' ${CDN} data: https://fonts.gstatic.com;
  frame-src https://accounts.google.com;
  connect-src 'self' ${CDN} https://oauth2.googleapis.com https://accounts.google.com https://images.unsplash.com;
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
  /* Gzips pages, API responses and assets. A CDN or proxy in front may add Brotli. */
  compress: true,
  assetPrefix: CDN || undefined,

  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  images: {
    formats: ["image/avif", "image/webp"],
    /* No photo here is wider than 1920, so larger copies would only repeat it. */
    deviceSizes: [640, 750, 828, 1080, 1280, 1440, 1920],
    /* 75 is the default. 60 is for large photos, where the difference cannot be seen. */
    qualities: [60, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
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
      /* A CDN on another domain needs this to serve the fonts */
      ...(CDN
        ? [{ source: "/_next/static/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }]
        : []),
      /* Who is signed in must never be cached */
      {
        source: "/api/v1/auth/:path*",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
      /* Files in public/: 1 year immutable, so a changed file needs a new name. Not the API's own files. */
      {
        source: "/:file((?!api/).+\\.(?:svg|jpg|jpeg|png|webp|avif|gif|ico|mp4|webm|woff|woff2))",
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
