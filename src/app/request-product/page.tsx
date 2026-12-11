import type { Metadata } from "next";
import Link from "next/link";
import { services } from "../../data/services";
import { resolveQuoteContext, type QuoteSearchParams } from "../../lib/quotes/context";
import { whatsappContact, whatsappNumber } from "../../lib/whatsapp-config";
import { analyticsAction } from "../../lib/analytics/contract";
import { bundledCatalog } from "../../lib/cms/assets";
import { getPublicCatalog } from "../../lib/cms/public";
import { QuoteForm } from "./quote-form";

export const metadata: Metadata = {
  title: "Cotizaciones y consultas",
  robots: { index: false, follow: false },
  description: "Prepará una cotización de compra asistida, casillero o importación para tu negocio con El Puente.",
};

export default async function RequestProductPage({
  searchParams,
}: {
  searchParams: Promise<QuoteSearchParams>;
}) {
  const params = await searchParams;
  const needsCatalog = params.source === "category" || params.source === "local-delivery";
  const { localProduct, selectedService, activeService, selectedCategory } = resolveQuoteContext(params, needsCatalog ? await getPublicCatalog() : bundledCatalog);
  const inquiry = selectedService?.inquiry;
  const fromQuickRequest = params.source === "home" && activeService === "clientes";
  const whatsappContext = localProduct ? "entrega-inmediata" : activeService;
  const contact = whatsappContact(whatsappContext, localProduct?.name);

  return (
    <main className="container-wide section-pad quote-page" id="contenido" tabIndex={-1}>
      <Link className="text-link" href="/"><span className="bridge-label">Volvé al inicio</span></Link>
      <p className="eyebrow mt-5">{localProduct ? "Entrega inmediata" : selectedService?.name ?? "Cotización"}</p>
      <h1>{inquiry?.heading ?? (localProduct ? "Prepará tu consulta" : "Solicitá un producto")}</h1>
      <p className="lead">{inquiry?.lead ?? (localProduct ? "Confirmá cuál es el producto que te interesa y agregá la talla, el color o el modelo si corresponde." : "Compartí el enlace o contanos qué querés traer. Agregá la talla, el color o el modelo cuando corresponda.")}</p>
      {selectedCategory && <p className="mt-3">Categoría: <strong>{selectedCategory.name}</strong></p>}
      <nav className="quote-service-links" aria-label="Elegí el servicio">
        {services.map(({ id, label }) => (
          <Link key={id} href={{ pathname: "/request-product", query: { service: id } }} aria-current={id === activeService ? "page" : undefined}
            {...analyticsAction("service_selected", { service: id, placement: "quote-form" })}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="quote-card">
        <p className="quote-notice" id="quote-note">
          {localProduct
            ? "La disponibilidad está por confirmar. Prepará tu consulta para compartirla por WhatsApp."
            : "Prepará tu solicitud acá y compartila con El Puente por WhatsApp."}
        </p>
        <noscript>
          <style>{"#quote-form { display: none; }"}</style>
          <p className="mt-4">Activá JavaScript para preparar tu {localProduct ? "consulta" : "solicitud"}. También podés <a className="underline" {...contact}>escribirnos por WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span></a>.</p>
        </noscript>
        <QuoteForm
          key={JSON.stringify([fromQuickRequest, activeService, selectedCategory?.id, localProduct?.id])}
          service={activeService}
          productName={localProduct?.name}
          product={localProduct?.id}
          category={selectedCategory?.id}
          fromQuickRequest={fromQuickRequest}
          inquiry={inquiry}
          whatsappHref={contact.href}
          whatsappNumber={whatsappNumber}
          whatsappContext={whatsappContext}
        />
      </div>
    </main>
  );
}
