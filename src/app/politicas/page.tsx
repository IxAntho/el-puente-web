import type { Metadata } from "next";
import { ArrowDown, ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { policyCategories } from "../../data/policies";
import { siteUrl } from "../../lib/site-url";
import { whatsappContact } from "../../lib/whatsapp-config";
import "./policies.css";

const description = "Conocé las condiciones de compra, entrega y devolución de El Puente en Guatemala. Consultá también nuestros servicios, el programa de referidos y tus derechos.";

export const metadata: Metadata = {
  title: "Políticas comerciales",
  description,
  alternates: siteUrl ? { canonical: "/politicas" } : undefined,
  openGraph: {
    title: "Políticas comerciales | El Puente",
    description,
    locale: "es_GT",
    siteName: "El Puente",
    type: "website",
    url: siteUrl ? "/politicas" : undefined,
  },
};

export default function PoliciesPage() {
  return (
    <main id="contenido" className="policies-page" tabIndex={-1}>
      <header className="policies-hero section-pad">
        <div className="container-wide policies-hero-inner">
          <div>
            <p className="eyebrow">Políticas comerciales</p>
            <h1>Comprá <em>con confianza.</em></h1>
            <p className="lead">Conocé las condiciones antes de confirmar tu compra. Acá encontrás qué esperar de tu pedido y cómo pedir ayuda si algo cambia.</p>
          </div>
          <div className="policies-contact">
            <h2>¿Tenés una consulta?</h2>
            <p>Usá nuestro canal oficial para resolver dudas o hacer una reclamación.</p>
            <a {...whatsappContact("soporte")} className="button" data-analytics-placement="policies">
              <MessageCircle size={18} aria-hidden="true" /> Escribinos por WhatsApp
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </div>
        </div>
      </header>

      <div className="container-wide section-pad policies-layout">
        <nav className="policies-index" aria-labelledby="policies-index-title">
          <h2 id="policies-index-title">En esta página</h2>
          <ul role="list">
            {policyCategories.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-link">
                  <span className="bridge-label">{title}</span><ArrowDown className="link-arrow link-arrow-down" size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="policies-categories">
          {policyCategories.map(({ id, title, topics }) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={`heading-${id}`}>
              <h2 id={`heading-${id}`}>{title}</h2>
              <div className="policies-accordion">
                {topics.map(({ title, paragraphs }) => (
                  <details className="policy-topic" key={title}>
                    <summary>
                      <span className="bridge-label">{title}</span><ChevronDown size={20} aria-hidden="true" />
                    </summary>
                    <div className="policy-topic-copy">
                      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <a href="https://diaco.gob.gt/" className="text-link">
            <span className="bridge-label">Consultá los mecanismos de reclamación de DIACO</span><ArrowRight className="link-arrow" size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}
