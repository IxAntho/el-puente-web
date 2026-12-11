import Link from "next/link";
import { adminConfig } from "../../lib/supabase/config";
import { requireAdministrator } from "../../lib/admin/session";
import { AdminHeading } from "./admin-heading";

const operations = { create: "Borrador creado", edit: "Borrador actualizado", publish: "Publicación", archive: "Archivo" };
const auditDate = new Intl.DateTimeFormat("es-GT", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Guatemala" });

export default async function AdminPage() {
  if (!adminConfig()) {
    return (
      <>
        <AdminHeading title="Panel sin configurar" />
        <section className="admin-card admin-narrow" aria-label="Estado de conexión">
          <p>La administración estará disponible cuando se conecte un proyecto de Supabase y se autorice el acceso al panel.</p>
        </section>
      </>
    );
  }

  const { client } = await requireAdministrator();
  const activity = await client.from("cms_audit").select("id, entry_id, operation, occurred_at")
    .order("id", { ascending: false }).limit(5);
  return (
    <>
      <AdminHeading title="Inicio" signedIn navigation current="home" />
      <section className="admin-card admin-narrow" aria-labelledby="admin-home-content">
        <h2 id="admin-home-content">Contenido del sitio</h2>
        <p>Administrá las categorías, las recomendaciones y las guías de temporada que se muestran en el sitio.</p>
        <Link href="/admin/contenido" className="button">Abrir contenido</Link>
      </section>
      <section className="admin-card admin-narrow" aria-labelledby="admin-activity">
        <h2 id="admin-activity">Actividad reciente</h2>
        {activity.error && <p>No pudimos consultar la actividad reciente.</p>}
        {activity.data?.length === 0 && <p>Todavía no hay cambios registrados.</p>}
        {!!activity.data?.length && <ul className="admin-list" role="list">
          {activity.data.map(event => <li key={event.id}>
            <div>
              <p>{operations[event.operation]}</p>
              <time className="admin-meta" dateTime={event.occurred_at}>{auditDate.format(new Date(event.occurred_at))}</time>
            </div>
            <Link className="text-link" href={`/admin/contenido/${event.entry_id}`}>Ver contenido</Link>
          </li>)}
        </ul>}
      </section>
    </>
  );
}
