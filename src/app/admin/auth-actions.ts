"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { allowAdminAttempt } from "../../lib/admin/rate";
import { isAdminActionOrigin, requireMember } from "../../lib/admin/session";
import type { AdminActionState, EnrollmentState } from "../../lib/admin/state";
import { clearAdminCookies, createAdminClient } from "../../lib/supabase/admin-client";

const originError = { error: "Abrí el panel desde el sitio autorizado de El Puente." };
const loginError = { error: "No pudimos iniciar sesión. Revisá tus credenciales y el acceso a tu cuenta." };
const limitError = { error: "Hubo varios intentos. Esperá unos minutos antes de volver a probar." };
const factorError = { error: "No pudimos consultar tu autenticador. Volvé a intentar." };

const loginInput = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(1024),
});
const factorInput = z.object({ factor: z.uuid(), code: z.string().regex(/^\d{6}$/) });

export async function login(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return originError;
  const input = loginInput.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!input.success) return loginError;

  const email = input.data.email.toLowerCase();
  if (!allowAdminAttempt("login", email)) return limitError;

  const client = await createAdminClient();
  if (!client) return loginError;
  try {
    const result = await client.auth.signInWithPassword({ email, password: input.data.password });
    if (result.error || !result.data.user) return loginError;
    const membership = await client.rpc("cms_is_administrator");
    if (membership.error || membership.data !== true) {
      try { await client.auth.signOut({ scope: "local" }); } finally { await clearAdminCookies(); }
      return loginError;
    }
  } catch {
    await clearAdminCookies();
    return loginError;
  }

  redirect("/admin/mfa");
}

export async function logout(): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return originError;
  try {
    const client = await createAdminClient();
    await client?.auth.signOut({ scope: "local" });
  } catch {
    // Clear the browser session even if the provider is unavailable.
  }
  await clearAdminCookies();
  redirect("/admin/ingresar");
}

export async function enrollMfa(): Promise<EnrollmentState> {
  if (!await isAdminActionOrigin()) return originError;
  const { client, userId, verified } = await requireMember();
  if (verified) redirect("/admin");
  if (!allowAdminAttempt("mfa", userId)) return limitError;

  try {
    const factors = await client.auth.mfa.listFactors();
    if (factors.error || !factors.data) return factorError;
    if (factors.data.totp.length) return { error: "Ya tenés un autenticador. Recargá la página para verificarlo." };
    for (const factor of factors.data.all) {
      if (factor.factor_type === "totp" && factor.status === "unverified") {
        const removed = await client.auth.mfa.unenroll({ factorId: factor.id });
        if (removed.error) return factorError;
      }
    }
    const enrollment = await client.auth.mfa.enroll({ factorType: "totp", issuer: "El Puente", friendlyName: "Panel de El Puente" });
    if (enrollment.error || !enrollment.data?.totp) return factorError;
    return { factorId: enrollment.data.id, secret: enrollment.data.totp.secret };
  } catch {
    return factorError;
  }
}

export async function verifyMfa(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return originError;
  const { client, userId, verified } = await requireMember();
  if (verified) redirect("/admin");
  const input = factorInput.safeParse({ factor: form.get("factor"), code: form.get("code") });
  if (!input.success) return { error: "Ingresá el código de seis dígitos de tu autenticador." };
  if (!allowAdminAttempt("mfa", userId)) return limitError;

  try {
    const factors = await client.auth.mfa.listFactors();
    if (factors.error || !factors.data?.all.some(factor => factor.id === input.data.factor && factor.factor_type === "totp")) {
      return factorError;
    }
    const result = await client.auth.mfa.challengeAndVerify({ factorId: input.data.factor, code: input.data.code });
    if (result.error) return { error: "El código no se pudo verificar. Probá el código actual de tu autenticador." };
  } catch {
    return factorError;
  }
  redirect("/admin");
}
