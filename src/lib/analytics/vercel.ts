import type { AnalyticsProvider } from "./client";
import type { AnalyticsConfig } from "./config";

const acquisitionOrigins: Record<string, string> = {
  "google.com": "https://www.google.com/",
  "google.com.gt": "https://www.google.com/",
  "bing.com": "https://www.bing.com/",
  "facebook.com": "https://www.facebook.com/",
  "instagram.com": "https://www.instagram.com/",
  "whatsapp.com": "https://www.whatsapp.com/",
  "wa.me": "https://www.whatsapp.com/",
  "tiktok.com": "https://www.tiktok.com/",
  "youtube.com": "https://www.youtube.com/",
};

export function acquisitionReferrer(value: string, origin: string) {
  if (!URL.canParse(value)) return;
  const referrer = new URL(value);
  if (referrer.origin === origin || referrer.protocol !== "https:" || referrer.username || referrer.password) return;
  return Object.entries(acquisitionOrigins).find(([host]) =>
    referrer.hostname === host || referrer.hostname.endsWith(`.${host}`),
  )?.[1];
}

export function createVercelAnalytics(config: AnalyticsConfig): AnalyticsProvider {
  let entryReferrer = acquisitionReferrer(document.referrer, config.origin);

  function send(channel: "view" | "event", data: Record<string, unknown>) {
    try {
      void fetch(`${config.endpoint}/${channel}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sv: "0.1.3", sdkn: "el-puente", sdkv: "1.0.0", ...data }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Analytics is optional, including when the browser blocks the request.
    }
  }

  return {
    view(path) {
      send("view", { o: config.origin + path, r: entryReferrer });
      entryReferrer = undefined;
    },
    event(path, event, properties) {
      if (config.mode === "full") send("event", { o: config.origin + path, en: event, ed: properties });
    },
  };
}
