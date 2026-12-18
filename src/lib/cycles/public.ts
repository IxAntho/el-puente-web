import "server-only";

import { createClient } from "@supabase/supabase-js";
import { supabaseConfig } from "../supabase/config";
import type { Database } from "../supabase/database";
import { publishedCycle, type PublishedCycle } from "./contracts";

export async function getPublicCycles(): Promise<PublishedCycle[]> {
  const config = supabaseConfig();
  if (!config) return [];

  try {
    const client = createClient<Database>(config.url, config.key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store", redirect: "error" }) },
    });
    const { data, error } = await client.rpc("cms_public_import_cycles").abortSignal(AbortSignal.timeout(2500));
    if (error || !data) return [];
    return data.flatMap(row => {
      const result = publishedCycle.safeParse(row);
      return result.success ? [result.data] : [];
    });
  } catch {
    return [];
  }
}
