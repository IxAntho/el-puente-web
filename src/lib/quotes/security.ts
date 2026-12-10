import "server-only";

import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";
import { isPreview, quoteOrigin, trustQuoteProxy } from "../site-url";

const minute = 60_000;
const digestKey = randomBytes(32);
const clientBuckets = new Map<string, Window>();
const duplicates = new Map<string, { fingerprint: string; expires: number }>();
const maxEntries = 2048;
let globalWindow: Window = { count: 0, expires: 0 };
let nextSweep = 0;

type Window = { count: number; expires: number };

function digest(value: string) {
  return createHmac("sha256", digestKey).update(value).digest("base64url");
}

function sweep(now: number) {
  if (now < nextSweep) return;
  for (const [key, { expires }] of clientBuckets) if (expires <= now) clientBuckets.delete(key);
  for (const [key, { expires }] of duplicates) if (expires <= now) duplicates.delete(key);
  nextSweep = now + minute;
}

export function isSameOriginQuote(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (!origin || (fetchSite && fetchSite !== "same-origin")) return false;
  if (quoteOrigin && origin === quoteOrigin) return true;
  if (quoteOrigin && !isPreview) return false;

  const local = URL.canParse(origin) ? new URL(origin) : undefined;
  return Boolean(local && origin === local.origin && local.protocol === "http:" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(local.hostname) && request.headers.get("host") === local.host);
}

export function checkQuoteRate(request: Request) {
  let clientKey: string | undefined;
  if (trustQuoteProxy) {
    const address = request.headers.get("x-el-puente-client-ip");
    if (!address || !isIP(address)) return { unavailable: true } as const;
    clientKey = digest(address);
  }

  const now = Date.now();
  sweep(now);
  if (globalWindow.expires <= now) globalWindow = { count: 0, expires: now + minute };
  if (globalWindow.count >= 90) return { retryAfter: Math.ceil((globalWindow.expires - now) / 1000) };

  if (clientKey) {
    const current = clientBuckets.get(clientKey);
    if (current && current.expires > now) {
      if (current.count >= 12) return { retryAfter: Math.ceil((current.expires - now) / 1000) };
      current.count++;
    } else {
      if (clientBuckets.size >= maxEntries && !current) return { retryAfter: 60 };
      clientBuckets.set(clientKey, { count: 1, expires: now + minute });
    }
  }
  globalWindow.count++;
  return {};
}

export function checkQuoteDuplicate(requestId: string, canonicalQuote: string) {
  const key = digest(requestId);
  const fingerprint = digest(canonicalQuote);
  const now = Date.now();
  const previous = duplicates.get(key);
  if (previous && previous.expires > now) return previous.fingerprint === fingerprint ? "replay" : "conflict";
  if (duplicates.size >= maxEntries && !previous) return "full";

  duplicates.set(key, { fingerprint, expires: now + 5 * minute });
  return "accepted";
}
