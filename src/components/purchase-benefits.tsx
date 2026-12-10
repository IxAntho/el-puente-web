import Image from "next/image";
import { ChevronDown, ClipboardList, MapPin, PackageCheck } from "lucide-react";

const benefits = [
  {
    icon: ClipboardList,
    title: "Cotizá antes de decidir",
    detail: "Revisá qué incluye la cotización y cuánto te costaría traer tu compra a Guatemala antes de confirmarla.",
  },
  {
    icon: PackageCheck,
    title: "Tené a alguien de tu lado",
    detail: "Cuando confirmás, coordinamos la compra y la importación. Si tenés dudas sobre tu pedido, podés consultarnos.",
  },
  {
    icon: MapPin,
    title: "Coordiná cómo recibir tu pedido",
    detail: "Consultá las opciones de entrega para tu ubicación y acordá con nosotros cómo recibir tu compra.",
  },
] as const;

export function PurchaseBenefits() {
  return (
    <section id="beneficios" className="container-wide benefits-chapter" aria-labelledby="benefits-title">
      <div id="guias" className="benefits-overview">
        <div className="chapter-heading" data-scroll-reveal>
          <p className="eyebrow">Beneficios</p>
          <h2 id="benefits-title">Comprá con <em>confianza.</em></h2>
        </div>

        <ul className="benefits-list" role="list">
          {benefits.map(({ icon: Icon, title, detail }) => (
            <li key={title}>
              <span className="benefit-icon"><Icon size={21} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </li>
          ))}
        </ul>

        <figure className="benefits-photo" data-scroll-reveal>
          <Image
            src="/images/products/IMG-ProductsReady2.jpg"
            alt="Pedidos envueltos en papel kraft con etiquetas de El Puente"
            fill
            sizes="(min-width: 1344px) 520px, (min-width: 800px) 43vw, 90vw"
          />
          <figcaption>Pedidos preparados por El Puente</figcaption>
        </figure>
      </div>

      <section className="referral" aria-labelledby="referral-title">
        <div className="referral-intro" data-scroll-reveal>
          <p className="eyebrow">Programa de referidos</p>
          <h3 id="referral-title">Compartí <em>El Puente.</em></h3>
          <p>Recomendale El Puente a un amigo. Si su primera compra cumple las condiciones, los dos reciben un beneficio.</p>
        </div>

        <div>
          <dl className="referral-rewards">
            <div><dt>Tu amigo recibe</dt><dd><strong>Q10</strong> de descuento en su primera compra</dd></div>
            <div><dt>Vos recibís</dt><dd><strong>Q15</strong> de crédito por cada referido que califique</dd></div>
          </dl>
          <details className="referral-terms">
            <summary><span className="bridge-label">Mirá las condiciones del programa</span><ChevronDown size={20} aria-hidden="true" /></summary>
            <ul>
              <li>El programa es solo para clientes que compran al detalle.</li>
              <li>Tu amigo debe ser cliente nuevo. Su primer pedido debe incluir un aporte de al menos Q50 a El Puente y quedar pagado y entregado.</li>
              <li>Podés usar tu crédito desde la siguiente caja de compras. Tiene una vigencia de 12 meses.</li>
              <li>Tu crédito puede cubrir hasta el 50 % del aporte a El Puente que corresponda a la compra en la que lo usés.</li>
            </ul>
          </details>
        </div>
      </section>
    </section>
  );
}
