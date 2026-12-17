import "server-only";

import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminClient } from "../supabase/admin-client";
import { adminConfig } from "../supabase/config";
import { adminGateway } from "./gateway";
import { securityEvent } from "../security/events";

export const gatewayIdentity = cache(async () => adminGateway(await headers()));

export async function isAdminActionOrigin() {
  const config = adminConfig();
  if (!config) return false;
  const request = await headers();
  const site = request.get("sec-fetch-site");
  const accepted = request.get("origin") === config.origin && (!site || site === "same-origin")
    && Boolean(await gatewayIdentity());
  if (!accepted) securityEvent("admin_origin_denied");
  return accepted;
}

export const getAdminSession = cache(async () => {
  const gateway = await gatewayIdentity();
  if (!gateway) return;
  const client = await createAdminClient();
  if (!client) return;

  try {
    const { data, error } = await client.auth.getClaims();
    if (error || !data?.claims.sub) return;
    if (gateway.email && data.claims.email?.toLowerCase() !== gateway.email) return;
    const factor = await client.rpc("cms_approved_factor");
    if (factor.error || !factor.data) {
      securityEvent("admin_membership_denied");
      return;
    }
    const activity = data.claims.aal === "aal2" ? await client.rpc("cms_admin_session", { renew: false }) : undefined;
    return { client, userId: data.claims.sub, factorId: factor.data, verified: activity?.data === true };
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
