import "server-only";

import { createClient } from "@supabase/supabase-js";
import { createHmac } from "node:crypto";
import { cmsServerKey, supabaseConfig } from "../supabase/config";
import type { Database } from "../supabase/database";
import { securityEvent } from "./events";

export async function takeSharedLimit(operation: "quote" | "login" | "mfa", identity?: string) {
  const config = supabaseConfig();
  const key = cmsServerKey();
  if (config && key) {
    try {
      const client = createClient<Database>(config.url, config.key, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
        global: {
          headers: { "x-el-puente-cms-key": key },
          fetch: (input, init) => fetch(input, { ...init, cache: "no-store", redirect: "error" }),
        },
      });
      const digest = identity ? createHmac("sha256", key).update(operation).update(":").update(identity).digest("hex") : null;
      const result = await client.rpc("cms_take_rate_limit", { operation, identity_digest: digest })
        .abortSignal(AbortSignal.timeout(1800));
      if (!result.error && typeof result.data === "number") return result.data;
    } catch {
      // Callers decide whether processing is safe while the shared limiter is unavailable.
    }
  }
  securityEvent("shared_limits_unavailable");
}
