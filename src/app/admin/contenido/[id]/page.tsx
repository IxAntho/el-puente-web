import Link from "next/link";
import { readContent } from "../../../../lib/admin/content";
import { AdminForm } from "../../admin-form";
import { AdminHeading } from "../../admin-heading";
import { setPublication } from "../actions";
import { ContentForm } from "../content-form";

const outcomes = {
  guardado: "Guardaste el borrador.",
  publicado: "Publicaste el contenido.",
  archivado: "Archivaste el contenido.",
};

export default async function EditContentPage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ resultado?: string }>;
}) {
  const { id } = await params;
  const content = await readContent(id);
  const { resultado } = await searchParams;
  const message = resultado && Object.hasOwn(outcomes, resultado) ? outcomes[resultado as keyof typeof outcomes] : undefined;

  return (
    <>
      <AdminHeading title="Editar contenido" signedIn navigation current="content" />
      {!content && <p className="admin-error" role="alert">No pudimos cargar este contenido. Intentá recargar la página.</p>}
      {content && <>
        {message && <p className="admin-notice" role="status">{message}</p>}
        <div className="admin-toolbar">
          <span className="admin-badge">{content.status}</span>
          <Link className="text-link" href={`/admin/contenido/${id}/vista-previa`}>Previsualizar borrador</Link>
        </div>
        <section className="admin-card admin-narrow" aria-label="Campos de contenido">
          <ContentForm key={content.entry.revision} kind={content.entry.kind} entry={content.entry} />
        </section>
        <section className="admin-card admin-narrow" aria-labelledby="admin-publication">
          <h2 id="admin-publication">Publicación</h2>
          <p>Estas acciones usan el último borrador guardado.</p>
          <Link href="/admin/mfa?renovar=1" className="text-link">Verificá tu autenticador</Link>
          <div className="admin-publication">
            {(["publish", "archive"] as const)
              .filter(operation => operation !== "archive" || content.entry.state !== "archived")
              .map(operation => (
                <AdminForm key={operation} action={setPublication} label={operation === "publish" ? "Publicar borrador" : "Archivar"}
                  secondary={operation === "archive"}>
                  <input type="hidden" name="operation" value={operation} />
                  <input type="hidden" name="id" value={id} />
                  <input type="hidden" name="revision" value={content.entry.revision} />
                </AdminForm>
              ))}
          </div>
        </section>
      </>}
    </>
  );
}
