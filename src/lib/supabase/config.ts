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

export function adminConfig() {
  const database = supabaseConfig();
  const origin = readOrigin(process.env.EL_PUENTE_ADMIN_ORIGIN);
  return database && origin ? { ...database, origin } : undefined;
}
