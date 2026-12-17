"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { gatewayIdentity, isAdminActionOrigin, requireMember } from "../../lib/admin/session";
import type { AdminActionState } from "../../lib/admin/state";
import { createAdminClient, clearAdminCookies } from "../../lib/supabase/admin-client";
import { securityEvent } from "../../lib/security/events";
import { takeSharedLimit } from "../../lib/security/rate";

const originError = { error: "Abrí el panel desde el sitio autorizado de El Puente." };
const loginError = { error: "No pudimos iniciar sesión. Revisá tus credenciales y el acceso a tu cuenta." };
const limitError = { error: "No pudimos continuar. Esperá unos minutos antes de volver a probar." };
const factorError = { error: "El código no se pudo verificar. Probá el código actual de tu autenticador." };

const loginInput = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(1024),
});

function rejectLogin() {
  securityEvent("admin_login_failed");
  return loginError;
}

async function allowsAttempt(operation: "login" | "mfa", identity: string) {
  const delay = await takeSharedLimit(operation, identity);
  if (delay !== 0) securityEvent("admin_rate_limited");
  return delay === 0;
}

export async function login(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return originError;
  if (form.getAll("email").length !== 1 || form.getAll("password").length !== 1) return rejectLogin();

  const input = loginInput.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!input.success) return rejectLogin();

  const email = input.data.email.toLowerCase();
  const gateway = await gatewayIdentity();
  if (!gateway || (gateway.email && email !== gateway.email)) return rejectLogin();
  if (!await allowsAttempt("login", email)) return limitError;

  await clearAdminCookies();
  const client = await createAdminClient();
  if (!client) return rejectLogin();
  try {
    const result = await client.auth.signInWithPassword({ email, password: input.data.password });
    if (result.error || !result.data.user) return rejectLogin();
    const membership = await client.rpc("cms_is_administrator");
    if (membership.error || membership.data !== true) {
      try { await client.auth.signOut({ scope: "local" }); } finally { await clearAdminCookies(); }
      return rejectLogin();
    }
  } catch {
    await clearAdminCookies();
    return rejectLogin();
  }
  redirect("/admin/mfa");
}

export async function logout(): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return originError;
  try {
    const client = await createAdminClient();
    if (client) {
      const lease = await client.rpc("cms_close_admin_session");
      const signOut = await client.auth.signOut({ scope: "local" });
      if (lease.error && signOut.error) securityEvent("admin_logout_incomplete");
    }
  } catch {
    securityEvent("admin_logout_incomplete");
  }
  await clearAdminCookies();
  redirect("/admin/ingresar");
}

export async function verifyMfa(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return originError;
  const { client, userId, factorId } = await requireMember();
  const code = form.get("code");
  if (form.getAll("code").length !== 1 || typeof code !== "string" || !/^\d{6}$/.test(code)) {
    return { error: "Ingresá el código de seis dígitos de tu autenticador." };
  }
  if (!await allowsAttempt("mfa", userId)) return limitError;

  let verified = false;
  try {
    const challenge = await client.auth.mfa.challengeAndVerify({ factorId, code });
    if (!challenge.error) {
      const session = await client.rpc("cms_admin_session", { renew: true });
      verified = !session.error && session.data === true;
    }
  } catch {
    // Provider errors never include details in the user response.
  }
  if (verified) redirect("/admin");
  securityEvent("admin_mfa_failed");
  return factorError;
}
