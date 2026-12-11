import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { services } from "../data/services";
import { analyticsAction } from "../lib/analytics/contract";
import { whatsappContact } from "../lib/whatsapp-config";

export function Services({ quotePath }: { quotePath: string }) {
  return (
    <section id="servicios" className="services section-pad" aria-labelledby="services-title" tabIndex={-1}>
      <div className="container-wide">
        <div className="services-heading chapter-heading" data-scroll-reveal>
          <h2 id="services-title">Tu manera de comprar. <em>Nuestro puente.</em></h2>
          <p className="lead">Cada compra es diferente. Encontrá la forma de comprar en Estados Unidos que mejor se adapta a vos.</p>
        </div>

        <nav className="service-waypoints" aria-label="Elegí tu forma de comprar">
          {services.map(({ id, name }) => (
            <a key={id} className="text-link" href={`#servicio-${id}`}
              {...analyticsAction("service_selected", { service: id, placement: "services" })}>
              <span className="bridge-label">{name}</span><ArrowDown className="link-arrow link-arrow-down" size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="service-spread">
          {services.map(({ id, label, name, headline, emphasis, description, steps, primary, secondary, image }) => {
            const isPersonal = id === "clientes";
            const quoteHref = { pathname: quotePath, query: { service: id } };
            const analytics = analyticsAction("service_selected", { service: id, placement: "services" });
            const { alt, ...imageProps } = image;

            return (
              <article id={`servicio-${id}`} key={id} className={`service-card service-${id}`} aria-labelledby={`service-title-${id}`}>
                <div className="service-card-copy">
                  <p className="eyebrow">{label} · {name}</p>
                  <h3 id={`service-title-${id}`}>{headline} <em>{emphasis}</em></h3>
                  <p className="service-description">{description}</p>
                  <div className="service-actions">
                    {isPersonal ? (
                      <Link href={quoteHref} className="button" {...analytics}>{primary}</Link>
                    ) : (
                      <a {...whatsappContact(id)} className="button" {...analytics} data-analytics-placement="services">
                        {primary}<ArrowUpRight size={17} aria-hidden="true" />
                        <span className="sr-only"> por WhatsApp (se abre en otra pestaña)</span>
                      </a>
                    )}
                    <Link href={isPersonal ? "#explorar" : quoteHref} className="text-link" {...analytics}>
                      <span className="bridge-label">{secondary}</span><ArrowRight className="link-arrow" size={16} aria-hidden="true" />
                    </Link>
                  </div>
                  <details className="service-steps">
                    <summary>
                      <span className="bridge-label">Cómo funciona</span><ChevronDown size={19} aria-hidden="true" />
                    </summary>
                    <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
                  </details>
                </div>
                <div className="service-photo"><Image {...imageProps} alt={alt} /></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
