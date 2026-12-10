import type { Metadata } from "next";
import Link from "next/link";
import { whatsAppHref } from "../../data/brand";
import { categories } from "../../data/home";
import { localDeliveryProducts } from "../../data/local-delivery";
import { services } from "../../data/services";
import { QuoteForm } from "./quote-form";

export const metadata: Metadata = {
  title: "Cotizaciones y consultas",
  robots: { index: false, follow: false },
  description: "Prepará una cotización de compra asistida, casillero o importación para tu negocio con El Puente.",
};

export default async function RequestProductPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string | string[]; source?: string | string[]; category?: string | string[]; product?: string | string[]; service?: string | string[] }>;
}) {
  const { query, source, category, product, service } = await searchParams;
  const localProduct = source === "local-delivery" ? localDeliveryProducts.find(({ id }) => id === product) : undefined;
  const selectedService = !localProduct ? services.find(({ id }) => id === service) : undefined;
  const inquiry = selectedService?.inquiry;
  const initialQuery = localProduct?.name ?? (typeof query === "string" ? query.trim().slice(0, 1000) : "");
  const categoryName = !inquiry && source === "category" ? categories.find(({ image }) => image === category)?.name : undefined;

  return (
    <main className="container-wide section-pad quote-page" id="contenido" tabIndex={-1}>
      <Link className="text-link" href="/"><span className="bridge-label">Volvé al inicio</span></Link>
      <p className="eyebrow mt-5">{localProduct ? "Entrega inmediata" : selectedService?.name ?? "Cotización"}</p>
      <h1>{inquiry?.heading ?? (localProduct ? "Prepará tu consulta" : "Solicitá un producto")}</h1>
      <p className="lead">{inquiry?.lead ?? (localProduct ? "Confirmá cuál es el producto que te interesa y agregá la talla, el color o el modelo si corresponde." : "Compartí el enlace o contanos qué querés traer. Agregá la talla, el color o el modelo cuando corresponda.")}</p>
      {categoryName && <p className="mt-3">Categoría: <strong>{categoryName}</strong></p>}
      <div className="quote-card">
        <p className="quote-notice" id="quote-note">
          {localProduct
            ? "La disponibilidad está por confirmar. Prepará tu consulta para compartirla por WhatsApp."
            : "Prepará tu solicitud acá y compartila con El Puente por WhatsApp."}
        </p>
        <noscript>
          <style>{"#quote-form { display: none; }"}</style>
          <p className="mt-4">Activá JavaScript para revisar y copiar los datos de tu {localProduct ? "consulta" : "solicitud"}. También podés <a className="underline" href={whatsAppHref}>escribirnos por WhatsApp</a>.</p>
        </noscript>
        <QuoteForm key={JSON.stringify([initialQuery, categoryName, localProduct?.id, selectedService?.id])} initialQuery={initialQuery} fromQuickRequest={source === "home" && !initialQuery} category={categoryName} availability={Boolean(localProduct)} inquiry={inquiry} />
      </div>
    </main>
  );
}
