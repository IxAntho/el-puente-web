import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import { beautyLocalProducts, featuredLocalProduct } from "../data/local-delivery";

function CampaignCrop({ photo, alt, sizes }: { photo: typeof featuredLocalProduct.photo; alt: string; sizes: string }) {
  const { file, width, height, crop } = photo;

  return (
    <span className="local-photo" style={{ aspectRatio: `${crop.width} / ${crop.height}` }}>
      <Image
        src={`/images/opportunities/${file}`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        style={{
          width: `${width / crop.width * 100}%`,
          insetInlineStart: `${-crop.x / crop.width * 100}%`,
          insetBlockStart: `${-crop.y / crop.height * 100}%`,
        }}
      />
    </span>
  );
}

function AvailabilityLink({ id, name, quotePath }: { id: string; name: string; quotePath: string }) {
  return (
    <Link
      className="text-link"
      href={{ pathname: quotePath, query: { source: "local-delivery", product: id } }}
      aria-label={`Prepará tu consulta por ${name}`}
    >
      <span className="bridge-label">Prepará tu consulta</span><ArrowRight size={16} className="link-arrow" aria-hidden="true" />
    </Link>
  );
}

export function LocalDelivery({ quotePath }: { quotePath: string }) {
  const feature = featuredLocalProduct;

  return (
    <section id="entrega-inmediata" className="local-delivery section-pad" aria-labelledby="local-delivery-title">
      <div className="container-wide">
        <div className="local-intro chapter-heading" data-scroll-reveal>
          <div>
            <p className="eyebrow">Entrega inmediata</p>
            <h2 id="local-delivery-title">¿Lo querés <em>para ya?</em></h2>
          </div>
          <div className="local-intro-copy">
            <p className="lead">Si lo tenemos en Guatemala, podés recibirlo sin esperar el próximo envío. Explorá estas ideas y prepará tu consulta.</p>
            <a href="#seleccion-local" className="button">
              Encontrá tu próximo favorito <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div id="seleccion-local" className="local-selection">
          <div className="local-status">
            <strong>Disponibilidad por confirmar</strong>
            <p>Estas son recomendaciones. Consultanos si el producto ya está disponible en Guatemala y qué opciones de entrega hay para tu ubicación.</p>
          </div>

          <div className="local-spread">
            <article className="local-feature" aria-labelledby="local-feature-title">
              <CampaignCrop photo={feature.photo} alt="Tenis Adidas Terrex rosados sobre una roca" sizes="(min-width: 1360px) 640px, (min-width: 800px) 48vw, 92vw" />
              <div className="local-feature-copy">
                <h3 id="local-feature-title">{feature.name}</h3>
                <p>{feature.description}</p>
                <AvailabilityLink id={feature.id} name={feature.name} quotePath={quotePath} />
              </div>
            </article>

            <div className="local-edits">
              <h3>Para tu rutina o para regalar</h3>
              {beautyLocalProducts.map(({ id, name, description, photo }) => (
                <details className="local-entry" key={id} name="local-delivery-picks">
                  <summary>
                    <CampaignCrop photo={photo} alt="" sizes="(min-width: 640px) 335px, 285px" />
                    <span className="bridge-label">{name}</span>
                    <ChevronDown size={19} aria-hidden="true" />
                  </summary>
                  <div className="local-entry-detail">
                    <p>{description}</p>
                    <AvailabilityLink id={id} name={name} quotePath={quotePath} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
