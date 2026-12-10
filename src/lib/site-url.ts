function getSiteUrl() {
  const value = process.env.EL_PUENTE_SITE_URL;
  if (!value || process.env.EL_PUENTE_PREVIEW === "1") return undefined;

  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("EL_PUENTE_SITE_URL must be the HTTPS origin of the public website.");
  }

  return url;
}

export const siteUrl = getSiteUrl();
