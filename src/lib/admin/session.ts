import "server-only";

import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminClient } from "../supabase/admin-client";
import { adminConfig } from "../supabase/config";

export async function isAdminActionOrigin() {
  const config = adminConfig();
  if (!config) return false;
  const request = await headers();
  const site = request.get("sec-fetch-site");
  return request.get("origin") === config.origin && (!site || site === "same-origin");
}

export const getAdminSession = cache(async () => {
  const client = await createAdminClient();
  if (!client) return;

  try {
    const { data, error } = await client.auth.getClaims();
    if (error || !data?.claims.sub) return;
    const membership = await client.rpc("cms_is_administrator");
    if (membership.error || membership.data !== true) return;
    return { client, userId: data.claims.sub, verified: data.claims.aal === "aal2" };
  } catch {
    return;
  }
});

export async function requireMember() {
  if (!adminConfig()) redirect("/admin");
  const session = await getAdminSession();
  if (!session) redirect("/admin/ingresar");
  return session;
}

export async function requireAdministrator() {
  const session = await requireMember();
  if (!session.verified) redirect("/admin/mfa");
  return session;
}
