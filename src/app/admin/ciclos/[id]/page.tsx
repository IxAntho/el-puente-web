import Link from "next/link";
import { cyclePublicationStatus, readCycle } from "../../../../lib/admin/cycles";
import { requireAdministrator } from "../../../../lib/admin/session";
import { AdminForm } from "../../admin-form";
import { AdminHeading } from "../../admin-heading";
import { setCyclePublication } from "../actions";
import { CycleForm } from "../cycle-form";

const outcomes = {
  guardado: "Guardaste el borrador del ciclo.",
  publicado: "Publicaste el ciclo.",
  archivado: "Archivaste el ciclo.",
};
const auditLabels = { create: "Borrador creado", edit: "Borrador actualizado", publish: "Publicación", archive: "Archivo" };
const auditDate = new Intl.DateTimeFormat("es-GT", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Guatemala" });

export default async function EditCyclePage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ resultado?: string }>;
}) {
  const { id } = await params;
  const cycle = await readCycle(id);
  const { client } = await requireAdministrator();
  const { resultado } = await searchParams;
  const message = resultado && Object.hasOwn(outcomes, resultado) ? outcomes[resultado as keyof typeof outcomes] : undefined;
  const audit = cycle && await client.from("cms_import_cycle_audit").select("id, operation, occurred_at")
    .eq("cycle_id", id).order("id", { ascending: false }).limit(10);

  return (
    <>
      <AdminHeading title="Editar ciclo" signedIn navigation current="cycles" />
      {!cycle && <p className="admin-error" role="alert">No pudimos cargar este ciclo. Intentá recargar la página.</p>}
      {cycle && <>
        {message && <p className="admin-notice" role="status">{message}</p>}
        <div className="admin-toolbar">
          <span className="admin-badge">{cyclePublicationStatus(cycle)}</span>
          <Link href={`/admin/ciclos/${id}/vista-previa`} className="text-link">Previsualizar borrador</Link>
        </div>
        <section className="admin-card admin-narrow" aria-label="Campos del ciclo">
          <CycleForm key={cycle.revision} cycle={cycle} />
        </section>
        <section className="admin-card admin-narrow" aria-labelledby="cycle-publication">
          <h2 id="cycle-publication">Publicación</h2>
          <p>Estas acciones usan el último borrador guardado.</p>
          <Link href="/admin/mfa?renovar=1" className="text-link">Verificá tu autenticador</Link>
          <div className="admin-publication">
            {(["publish", "archive"] as const).filter(operation => operation !== "archive" || cycle.state !== "archived")
              .map(operation => <AdminForm key={operation} action={setCyclePublication}
                label={operation === "publish" ? "Publicar borrador" : "Archivar"} secondary={operation === "archive"}>
                <input type="hidden" name="operation" value={operation} />
                <input type="hidden" name="id" value={id} />
                <input type="hidden" name="revision" value={cycle.revision} />
              </AdminForm>)}
          </div>
        </section>
        <section className="admin-card admin-narrow" aria-labelledby="cycle-audit">
          <h2 id="cycle-audit">Actividad del ciclo</h2>
          {audit?.error && <p className="admin-error" role="alert">No pudimos cargar la actividad.</p>}
          {audit?.data?.length ? <ul className="admin-list" role="list">
            {audit.data.map(event => <li key={event.id}>
              <span>{auditLabels[event.operation]}</span>
              <time className="admin-meta" dateTime={event.occurred_at}>{auditDate.format(new Date(event.occurred_at))}</time>
            </li>)}
          </ul> : null}
        </section>
      </>}
    </>
  );
}
