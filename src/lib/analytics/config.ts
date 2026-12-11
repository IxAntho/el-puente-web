import "server-only";

import { siteUrl } from "../site-url";

export type AnalyticsConfig = {
  origin: string;
  mode: "views" | "full";
  endpoint: string;
};

export function getAnalyticsConfig(): AnalyticsConfig | undefined {
  if (process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV !== "production" || !siteUrl) return;

  const mode = process.env.EL_PUENTE_ANALYTICS;
  if (mode !== "views" && mode !== "full") return;

  const endpoint = process.env.EL_PUENTE_VERCEL_ANALYTICS_PATH || "/_vercel/insights";
  if (!/^(?:\/_vercel\/insights|\/[a-zA-Z0-9_-]{6,64})$/.test(endpoint)) return;

  return { origin: siteUrl.origin, mode, endpoint };
}
