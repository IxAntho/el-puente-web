import "server-only";

import { createHmac, randomBytes } from "node:crypto";

const key = randomBytes(32);
const windowMs = 15 * 60 * 1000;
const maxIdentities = 1024;
type Bucket = { attempts: number; until: number };
const buckets = new Map<string, Bucket>();

export function allowAdminAttempt(operation: "login" | "mfa", identity: string) {
  const now = Date.now();
  for (const [id, bucket] of buckets) if (bucket.until <= now) buckets.delete(id);

  const id = createHmac("sha256", key).update(operation).update(":").update(identity).digest("hex");
  const current = buckets.get(id);
  const globalKey = `all-${operation}`;
  const global = buckets.get(globalKey);
  if ((current?.attempts ?? 0) >= (operation === "login" ? 8 : 12)
    || (global?.attempts ?? 0) >= 48
    || (!current && buckets.size >= maxIdentities)) return false;

  buckets.set(id, current ? { ...current, attempts: current.attempts + 1 } : { attempts: 1, until: now + windowMs });
  buckets.set(globalKey, global ? { ...global, attempts: global.attempts + 1 } : { attempts: 1, until: now + windowMs });
  return true;
}
