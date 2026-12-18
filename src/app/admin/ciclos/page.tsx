import Link from "next/link";
import { cyclePublicationStatus } from "../../../lib/admin/cycles";
import { requireAdministrator } from "../../../lib/admin/session";
import { cycleStatusLabels } from "../../../lib/cycles/status";
import { AdminHeading } from "../admin-heading";

export default async function CyclesPage() {
  const { client } = await requireAdministrator();
  const { data, error } = await client.from("cms_import_cycles").select("*").order("opens_on", { ascending: false }).order("id");

  return (
    <>
      <AdminHeading title="Ciclos de importación" signedIn navigation current="cycles" />
      <div className="admin-toolbar">
        <p>Prepará y publicá las fechas de los próximos envíos a Guatemala.</p>
        <Link href="/admin/ciclos/nuevo" className="button">Crear ciclo</Link>
      </div>
      {error ? <p className="admin-error" role="alert">No pudimos cargar los ciclos. Intentá recargar la página.</p> : (
        <section className="admin-card" aria-label="Ciclos guardados">
          {data?.length ? <ul className="admin-list" role="list">
            {data.map(cycle => (
              <li key={cycle.id}>
                <div>
                  <Link href={`/admin/ciclos/${cycle.id}`} className="text-link">{cycle.name}</Link>
                  <p className="admin-meta">Apertura: <time dateTime={cycle.opens_on}>{cycle.opens_on}</time> · {cycleStatusLabels[cycle.status]}</p>
                </div>
                <span className="admin-badge">{cyclePublicationStatus(cycle)}</span>
              </li>
            ))}
          </ul> : <p>Todavía no hay ciclos guardados.</p>}
        </section>
      )}
    </>
  );
}
