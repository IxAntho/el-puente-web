import type { NextConfig } from "next";

const isPreview = process.env.EL_PUENTE_PREVIEW === "1";

const config: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    inlineCss: isPreview,
  },
  async headers() {
    // Keep HTML and its asset hashes together when a preview build is replaced.
    return isPreview ? [{
      source: "/",
      headers: [{ key: "Cache-Control", value: "private, no-store" }],
    }] : [];
  },
};

export default config;
