import { redirect } from "next/navigation";
import { adminConfig } from "../../../lib/supabase/config";
import { getAdminSession } from "../../../lib/admin/session";
import { AdminForm } from "../admin-form";
import { AdminHeading } from "../admin-heading";
import { login } from "../auth-actions";

export default async function LoginPage() {
  if (!adminConfig()) redirect("/admin");
  const session = await getAdminSession();
  if (session) redirect(session.verified ? "/admin" : "/admin/mfa");

  return (
    <>
      <AdminHeading title="Ingresá al panel" />
      <section className="admin-card admin-narrow" aria-label="Inicio de sesión">
        <p>Usá tu cuenta autorizada y tené a mano tu autenticador.</p>
        <AdminForm action={login} label="Iniciar sesión">
          <label htmlFor="admin-email">Correo
            <input id="admin-email" name="email" type="email" autoComplete="username" maxLength={254} required />
          </label>
          <label htmlFor="admin-password">Contraseña
            <input id="admin-password" name="password" type="password" autoComplete="current-password" maxLength={1024} required />
          </label>
        </AdminForm>
      </section>
    </>
  );
}
