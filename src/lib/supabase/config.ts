import "server-only";

function readOrigin(value: string | undefined) {
  if (!value || !URL.canParse(value)) return;
  const url = new URL(value);
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.href !== `${url.origin}/` || (url.protocol !== "https:" && !(loopback && url.protocol === "http:"))) return;
  return url.origin;
}

function isPublishableKey(key: string | undefined): key is string {
  if (!key) return false;
  if (/^sb_publishable_[a-zA-Z0-9_-]+$/.test(key)) return true;
  // The local Supabase CLI also provides a legacy JWT with the anon role.
  const jwt = /^[\w-]+\.([\w-]+)\.[\w-]+$/.exec(key);
  if (!jwt) return false;
  try {
    return JSON.parse(Buffer.from(jwt[1], "base64url").toString()).role === "anon";
  } catch {
    return false;
  }
}

export function supabaseConfig() {
  const url = readOrigin(process.env.SUPABASE_URL);
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  return url && isPublishableKey(key) ? { url, key } : undefined;
}

export function usesManagedContent() {
  return Boolean(process.env.SUPABASE_URL || process.env.SUPABASE_PUBLISHABLE_KEY);
}

export function cmsServerKey() {
  const value = process.env.EL_PUENTE_CMS_SERVER_KEY;
  return value && /^[0-9a-f]{64}$/.test(value) ? value : undefined;
}

export function adminConfig() {
  if (process.env.EL_PUENTE_ADMIN_ENABLED !== "1") return;
  const database = supabaseConfig();
  const origin = readOrigin(process.env.EL_PUENTE_ADMIN_ORIGIN);
  const serverKey = cmsServerKey();
  if (!database || !origin || !serverKey) return;

  const local = /^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(origin);
  const issuer = readOrigin(process.env.EL_PUENTE_ACCESS_TEAM_URL);
  const audience = process.env.EL_PUENTE_ACCESS_AUDIENCE;
  const gateway = issuer && /^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer)
    && audience && /^[0-9a-f]{64}$/.test(audience) ? { issuer, audience } : undefined;
  if (!local && (!gateway || process.env.EL_PUENTE_PREVIEW === "1"
    || (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"))) return;
  return { ...database, origin, serverKey, gateway: local ? undefined : gateway };
}
