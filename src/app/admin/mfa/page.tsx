import { redirect } from "next/navigation";
import { requireMember } from "../../../lib/admin/session";
import { AdminHeading } from "../admin-heading";
import { MfaForm } from "./mfa-form";

export default async function MfaPage() {
  const { client, verified } = await requireMember();
  if (verified) redirect("/admin");

  const { data, error } = await client.auth.mfa.listFactors();

  return (
    <>
      <AdminHeading title="Verificá tu acceso" signedIn />
      <section className="admin-card admin-narrow" aria-label="Verificación en dos pasos">
        {error
          ? <p className="admin-error" role="alert">No pudimos consultar tu autenticador. Volvé a cargar la página.</p>
          : <MfaForm verifiedFactor={data?.totp[0]?.id} />}
      </section>
    </>
  );
}
