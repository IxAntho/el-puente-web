function readHttpsOrigin(name: string, value: string | undefined) {
  if (!value) return undefined;

  const url = URL.canParse(value) ? new URL(value) : undefined;
  if (!url || url.protocol !== "https:" || url.username || url.password || url.href !== `${url.origin}/`) {
    throw new Error(`${name} must be an HTTPS origin without a path or credentials.`);
  }

  return url;
}

function readFlag(name: string, value: string | undefined) {
  if (value && value !== "0" && value !== "1") throw new Error(`${name} must be 0 or 1.`);
  return value === "1";
}

export const isPreview = readFlag("EL_PUENTE_PREVIEW", process.env.EL_PUENTE_PREVIEW);
export const siteUrl = isPreview ? undefined : readHttpsOrigin("EL_PUENTE_SITE_URL", process.env.EL_PUENTE_SITE_URL);
const previewQuoteOrigin = readHttpsOrigin("EL_PUENTE_QUOTE_ORIGIN", process.env.EL_PUENTE_QUOTE_ORIGIN);
export const quoteOrigin = siteUrl?.origin ?? previewQuoteOrigin?.origin;
export const trustQuoteProxy = readFlag("EL_PUENTE_TRUST_QUOTE_PROXY", process.env.EL_PUENTE_TRUST_QUOTE_PROXY);
