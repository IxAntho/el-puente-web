import { requireAdministrator } from "../../../../lib/admin/session";
import { AdminHeading } from "../../admin-heading";
import { CycleForm } from "../cycle-form";

export default async function NewCyclePage() {
  await requireAdministrator();

  return (
    <>
      <AdminHeading title="Crear ciclo" signedIn navigation current="cycles" />
      <section className="admin-card admin-narrow" aria-label="Nuevo ciclo">
        <CycleForm />
      </section>
    </>
  );
}
