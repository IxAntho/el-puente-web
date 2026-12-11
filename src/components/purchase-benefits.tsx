import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ClipboardList, PackageCheck, ShieldCheck } from "lucide-react";
import { referralRewards } from "../data/policies";
import { analyticsAction } from "../lib/analytics/contract";
import { whatsappContact } from "../lib/whatsapp-config";

const benefits = [
  {
    icon: ClipboardList,
    title: "Sabé cuánto vas a pagar",
    detail: "Revisá el precio y las condiciones de tu cotización antes de confirmar la compra.",
  },
  {
    icon: ShieldCheck,
    title: "Tu compra, con tu autorización",
    detail: "Te pedimos autorización antes de cambiar lo acordado o hacer una compra adicional.",
  },
  {
    icon: PackageCheck,
    title: "Te acompañamos durante el proceso",
    detail: "Te avisamos cuando tu pedido esté disponible y te contamos cómo podés recibirlo.",
  },
] as const;

export function PurchaseBenefits() {
  const referralAnalytics = analyticsAction("referral_interest", { placement: "referrals" });

  return (
    <section id="beneficios" className="container-wide benefits-chapter" aria-labelledby="benefits-title" tabIndex={-1}>
      <div id="guias" className="benefits-overview">
        <div className="chapter-heading" data-scroll-reveal>
          <p className="eyebrow">Beneficios</p>
          <h2 id="benefits-title">Comprá con <em>confianza.</em></h2>
        </div>

        <div>
          <ul className="benefits-list" role="list">
            {benefits.map(({ icon: Icon, title, detail }) => (
              <li key={title}>
                <span className="benefit-icon"><Icon size={21} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{detail}</p></div>
              </li>
            ))}
          </ul>
          <Link href="/politicas" className="text-link benefits-policy-link">
            <span className="bridge-label">Conocé nuestras políticas</span><ArrowRight className="link-arrow" size={16} aria-hidden="true" />
          </Link>
        </div>

        <figure className="benefits-photo" data-scroll-reveal>
          <Image
            src="/images/products/IMG-ProductsReady2.png"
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
          <p>Recomendale El Puente a un amigo. Consultá si el programa está activo y qué condiciones aplican para usar los beneficios.</p>
        </div>

        <div>
          <dl className="referral-rewards">
            <div><dt>Para tu amigo</dt><dd><strong>{referralRewards.firstPurchase}</strong> de descuento en su primera compra si califica</dd></div>
            <div><dt>Para vos</dt><dd><strong>{referralRewards.credit}</strong> de crédito por cada referido que califique</dd></div>
          </dl>
          <details className="referral-terms">
            <summary {...referralAnalytics}><span className="bridge-label">Mirá las condiciones del programa</span><ChevronDown size={20} aria-hidden="true" /></summary>
            <ul>
              <li>El programa es solo para clientes que compran al detalle.</li>
              <li>Tu amigo debe ser cliente nuevo. Su primer pedido debe quedar pagado y entregado.</li>
              <li>Podés usar tu crédito desde la siguiente caja de compras. Tiene una vigencia de 12 meses.</li>
              <li>Consultá con El Puente si tu compra califica y cómo podés aplicar el crédito.</li>
            </ul>
            <Link href="/politicas#lealtad-y-referidos" className="text-link" {...referralAnalytics}>
              <span className="bridge-label">Leé la política de referidos</span><ArrowRight className="link-arrow" size={16} aria-hidden="true" />
            </Link>
          </details>
          <a {...whatsappContact("lealtad")} className="text-link" {...referralAnalytics} data-analytics-placement="referrals">
            <span className="bridge-label">Consultá por referidos en WhatsApp</span><span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
        </div>
      </section>
    </section>
  );
}
