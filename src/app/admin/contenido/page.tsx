import Link from "next/link";
import { listContent } from "../../../lib/admin/content";
import { contentKinds, contentLabels } from "../../../lib/cms/assets";
import { AdminHeading } from "../admin-heading";

export default async function ContentPage() {
  const entries = await listContent();

  return (
    <>
      <AdminHeading title="Contenido" signedIn navigation current="content" />
      <div className="admin-toolbar">
        <p>Guardá los cambios como borrador y publicalos cuando los hayas revisado.</p>
        <Link href="/admin/contenido/nuevo" className="button">Crear contenido</Link>
      </div>
      {!entries && <p className="admin-error" role="alert">No pudimos cargar el contenido. Intentá recargar la página.</p>}
      {entries && contentKinds.map(kind => (
        <section className="admin-card" key={kind} aria-labelledby={`admin-list-${kind}`}>
          <h2 id={`admin-list-${kind}`}>{contentLabels[kind]}</h2>
          <ul className="admin-list" role="list">
            {entries.filter(entry => entry.kind === kind).map(entry => (
              <li key={entry.id}>
                <div>
                  <Link href={`/admin/contenido/${entry.id}`} className="text-link">{entry.title}</Link>
                  <p className="admin-meta">Orden {entry.display_order}{entry.expires_on ? ` · Vigencia hasta ${entry.expires_on}` : ""}</p>
                </div>
                <span className="admin-badge">{entry.status}</span>
              </li>
            ))}
          </ul>
          {!entries.some(entry => entry.kind === kind) && <p>Todavía no hay contenido en esta sección.</p>}
        </section>
      ))}
    </>
  );
}
