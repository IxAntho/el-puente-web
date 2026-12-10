export const quoteFieldLimits = {
  description: 1000,
  link: 1000,
  variant: 160,
  quantity: 3,
  referral: 40,
  length: 8,
  width: 8,
  height: 8,
  weight: 8,
  shipmentDetails: 700,
  businessName: 120,
  estimatedQuantities: 160,
  needs: 700,
} as const;

export type QuoteField = keyof typeof quoteFieldLimits;
export type QuoteValues = Partial<Record<QuoteField, string>>;
export type QuoteFailure = { ok: false; message: string; fields?: QuoteValues };
export type QuoteResponse = { ok: true; draft: string } | QuoteFailure;

export function isProductLink(value: string) {
  if (!/^https?:\/\//i.test(value) || /[\s\\]/.test(value)) return false;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (!url.hostname || url.username || url.password) return false;

  const keys = [...url.searchParams.keys(), ...new URLSearchParams(url.hash.slice(1)).keys()];
  return !keys.some((key) => /^(?:access_token|auth_token|id_token|refresh_token|password|client_secret|api[_-]?key)$/i.test(key));
}
