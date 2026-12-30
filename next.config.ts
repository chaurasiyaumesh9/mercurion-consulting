import type { NextConfig } from "next";

const legacyServiceRedirects = [
  "/services",
  "/services/angular-migration-modernization",
  "/services/enterprise-angular-development",
  "/services/frontend-delivery-enablement",
  "/services/frontend-performance-optimization",
].map((source) => ({
  source,
  destination: "/#services",
  permanent: true,
}));

const nextConfig: NextConfig = {
  // Redirect all HTTP traffic to HTTPS
  async redirects() {
    return [
      ...legacyServiceRedirects,
      {
        source: "/:path*",
        has: [
          {
            type: "header",
            key: "x-forwarded-proto",
            value: "http",
          },
        ],
        destination: "https://mercurionconsulting.com/:path*",
        permanent: true, // 301 redirect (tells search engines this is permanent)
      },
    ];
  },

  // Image optimization configuration
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },

  // Optimize production builds
  compress: true, // Enable gzip compression

  // Security headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/data/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
      {
        source: "/Umesh-Chaurasiya-CV.pdf",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
