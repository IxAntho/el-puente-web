import Link from "next/link";
import { ImportCycleDetails } from "../../../../../components/import-cycle-details";
import { readCycle } from "../../../../../lib/admin/cycles";
import { guatemalaDate } from "../../../../../lib/cms/contracts";
import { cycleStatusOn } from "../../../../../lib/cycles/status";
import { AdminHeading } from "../../../admin-heading";

export default async function PreviewCyclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cycle = await readCycle(id);

  return (
    <>
      <AdminHeading title="Vista previa del ciclo" signedIn navigation current="cycles" />
      <Link href={`/admin/ciclos/${id}`} className="text-link">Volvé a editar</Link>
      {!cycle && <p className="admin-error" role="alert">No pudimos cargar el borrador.</p>}
      {cycle && <div className="admin-card admin-narrow">
        <ImportCycleDetails cycle={{ ...cycle, status: cycleStatusOn(cycle, guatemalaDate()) }} label="Borrador guardado" heading="h2" />
        <p className="admin-meta">La página de inicio muestra los ciclos publicados según su estado y las fechas vigentes en Guatemala.</p>
      </div>}
    </>
  );
}
