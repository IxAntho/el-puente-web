import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  return ["/", "/politicas"].map((path) => ({ url: new URL(path, siteUrl).href }));
}
