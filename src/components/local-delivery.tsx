import { ArrowDown } from "lucide-react";
import type { LocalDeliveryProduct } from "../data/local-delivery";
import { whatsappContact } from "../lib/whatsapp-config";
import { LocalProductCarousel } from "./local-product-carousel";

export function LocalDelivery({ quotePath, products }: { quotePath: string; products: LocalDeliveryProduct[] }) {
  return (
    <section id="entrega-inmediata" className="local-delivery section-pad" aria-labelledby="local-delivery-title" tabIndex={-1}>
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

        <div id="seleccion-local" className="local-selection" tabIndex={-1}>
          <div className="local-status">
            <strong>Disponibilidad por confirmar</strong>
            <p>Estas son recomendaciones. Consultanos si el producto ya está disponible en Guatemala y qué opciones de entrega hay para tu ubicación.</p>
            <a {...whatsappContact("entrega-inmediata")} className="text-link" data-analytics-placement="immediate-delivery">
              <span className="bridge-label">Consultá por WhatsApp</span><span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </div>

          {products.length > 0 && <LocalProductCarousel key={products.map(({ id }) => id).join(",")} products={products} quotePath={quotePath} />}
        </div>
      </div>
    </section>
  );
}
