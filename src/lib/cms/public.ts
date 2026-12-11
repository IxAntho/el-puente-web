import "server-only";

import { createClient } from "@supabase/supabase-js";
import { cache } from "react";
import { categories } from "../../data/home";
import { localDeliveryProducts } from "../../data/local-delivery";
import { seasons } from "../../data/seasons";
import { supabaseConfig, usesManagedContent } from "../supabase/config";
import type { Database } from "../supabase/database";
import { bundledCatalog, seasonLabels, type PublicCatalog } from "./assets";
import { guatemalaDate, publicEntry } from "./contracts";

export const getPublicCatalog = cache(async (): Promise<PublicCatalog> => {
  if (!usesManagedContent()) return bundledCatalog;

  // After setup, never resurrect a removed or expired entry from the bundled seed.
  const catalog: PublicCatalog = { categories: [], recommendations: [], seasons: [] };
  const config = supabaseConfig();
  if (!config) return catalog;

  try {
    const client = createClient<Database>(config.url, config.key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
    });
    const { data, error } = await client.from("cms_published").select("*")
      .order("display_order").order("id").abortSignal(AbortSignal.timeout(2500));

    if (error || !data) return catalog;
    const today = guatemalaDate();
    for (const row of data) {
      const entry = publicEntry.safeParse(row);
      if (!entry.success) continue;
      const { id, kind, slot, image_key, title, description, expires_on } = entry.data;
      if (expires_on && expires_on < today) continue;

      if (kind === "category") {
        const asset = categories.find(({ image }) => image === image_key);
        if (asset) catalog.categories.push({ id, name: title, description, theme: asset.image, photo: asset.photo });
      } else if (kind === "recommendation") {
        const asset = localDeliveryProducts.find(({ id }) => id === image_key);
        if (asset) catalog.recommendations.push({ id, name: title, description, photo: asset.photo, photoAlt: asset.photoAlt });
      } else if (slot) {
        const asset = seasons.find(({ id }) => id === image_key);
        if (asset) catalog.seasons.push({ id: slot, name: seasonLabels[slot], image: asset.image, alt: asset.alt, title, description });
      }
    }
    return catalog;
  } catch {
    return catalog;
  }
});
