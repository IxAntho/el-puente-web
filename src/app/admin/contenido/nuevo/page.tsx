import Link from "next/link";
import { requireAdministrator } from "../../../../lib/admin/session";
import { contentKinds, contentLabels } from "../../../../lib/cms/assets";
import { AdminHeading } from "../../admin-heading";
import { ContentForm } from "../content-form";

export default async function NewContentPage({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  await requireAdministrator();
  const { tipo } = await searchParams;
  const kind = contentKinds.find(kind => kind === tipo) ?? "category";

  return (
    <>
      <AdminHeading title="Crear contenido" signedIn navigation current="content" />
      <nav className="admin-nav" aria-label="Tipo de contenido">
        {contentKinds.map(type => (
          <Link key={type} aria-current={kind === type ? "page" : undefined} href={`/admin/contenido/nuevo?tipo=${type}`}>
            {contentLabels[type]}
          </Link>
        ))}
      </nav>
      <section className="admin-card admin-narrow" aria-label="Nuevo borrador">
        <ContentForm key={kind} kind={kind} />
      </section>
    </>
  );
}
