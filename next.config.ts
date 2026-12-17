import type { NextConfig } from "next";
import { isPreview, siteUrl } from "./src/lib/site-url";

const noIndex = { key: "X-Robots-Tag", value: "noindex, nofollow" };

// Static Next.js pages use inline bootstrap scripts, and responsive images use inline styles.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "connect-src 'self'",
  "img-src 'self' data:",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'self'",
  "base-uri 'none'",
  "form-action 'self'",
].join("; ");

const config: NextConfig = {
  agentRules: false,
  poweredByHeader: false,
  logging: { incomingRequests: false },
  images: {
    localPatterns: [{ pathname: "/images/**", search: "" }],
    deviceSizes: [640, 672, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 544],
  },
  experimental: {
    agentUpgrade: false,
    inlineCss: isPreview,
    serverActions: { bodySizeLimit: "32kb" },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...(siteUrl && process.env.NODE_ENV === "production" ? [
            { key: "Strict-Transport-Security", value: "max-age=31536000" },
          ] : []),
          ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }] : []),
          ...(siteUrl ? [] : [noIndex]),
        ],
      },
      {
        source: "/admin/:path*",
        headers: [noIndex, { key: "Cache-Control", value: "private, no-store" }],
      },
      {
        source: "/request-product",
        headers: [noIndex, { key: "Cache-Control", value: "private, no-store" }],
      },
      {
        source: "/api/quotes",
        headers: [
          noIndex,
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Content-Security-Policy", value: "default-src 'none'; frame-ancestors 'none'; base-uri 'none'" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
      // Keep preview HTML and its asset hashes together when a build is replaced.
      ...(isPreview ? ["/", "/politicas"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      })) : []),
    ];
  },
};

export default config;
