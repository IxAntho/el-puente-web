import { redirect } from "next/navigation";
import { requireMember } from "../../../lib/admin/session";
import { AdminForm } from "../admin-form";
import { AdminHeading } from "../admin-heading";
import { verifyMfa } from "../auth-actions";

export default async function MfaPage({ searchParams }: { searchParams: Promise<{ renovar?: string }> }) {
  const { verified } = await requireMember();
  const { renovar } = await searchParams;
  if (verified && renovar !== "1") redirect("/admin");

  return (
    <>
      <AdminHeading title="Verificá tu acceso" signedIn />
      <section className="admin-card admin-narrow" aria-label="Verificación en dos pasos">
        <AdminForm action={verifyMfa} label="Verificar código">
          <label htmlFor="admin-code">Código de seis dígitos
            <input id="admin-code" name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required />
          </label>
        </AdminForm>
      </section>
    </>
  );
}
