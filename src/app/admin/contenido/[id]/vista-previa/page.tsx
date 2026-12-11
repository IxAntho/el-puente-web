import Image from "next/image";
import Link from "next/link";
import { categories } from "../../../../../data/home";
import { localDeliveryProducts } from "../../../../../data/local-delivery";
import { seasons } from "../../../../../data/seasons";
import { CampaignCrop } from "../../../../../components/campaign-crop";
import { readContent } from "../../../../../lib/admin/content";
import { contentLabels } from "../../../../../lib/cms/assets";
import { AdminHeading } from "../../../admin-heading";

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const content = await readContent(id);

  return (
    <>
      <AdminHeading title="Vista previa" signedIn navigation current="content" />
      <Link className="text-link" href={`/admin/contenido/${id}`}>Volvé a editar</Link>
      {!content && <p className="admin-error" role="alert">No pudimos cargar el borrador.</p>}
      {content && <article className="admin-card admin-narrow">
        <p className="eyebrow">{contentLabels[content.entry.kind]} · Borrador guardado</p>
        <div className="admin-artwork">
          {content.entry.kind === "category" && categories.filter(({ image }) => image === content.entry.image_key)
            .map(({ image, photo }) => <Image {...photo} key={image} alt="" />)}
          {content.entry.kind === "recommendation" && localDeliveryProducts.filter(({ id }) => id === content.entry.image_key)
            .map(({ id, photo, photoAlt }) => <CampaignCrop key={id} photo={photo} alt={photoAlt} />)}
          {content.entry.kind === "season" && seasons.filter(({ id }) => id === content.entry.image_key)
            .map(({ id, image, alt }) => <Image key={id} src={`/images/homepage/${image}`} width={720} height={440} alt={alt} />)}
        </div>
        <h2>{content.entry.title}</h2>
        <p>{content.entry.description}</p>
      </article>}
    </>
  );
}
