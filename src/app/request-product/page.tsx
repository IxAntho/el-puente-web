import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "../../data/home";
import { localDeliveryProducts } from "../../data/local-delivery";
import { QuoteForm } from "./quote-form";

export const metadata: Metadata = {
  title: "Solicitá un producto",
  description: "Prepará los datos de un producto de Estados Unidos para pedir una cotización de El Puente.",
};

export default async function RequestProductPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string | string[]; source?: string | string[]; category?: string | string[]; product?: string | string[] }>;
}) {
  const { query, source, category, product } = await searchParams;
  const localProduct = source === "local-delivery" ? localDeliveryProducts.find(({ id }) => id === product) : undefined;
  const initialQuery = localProduct?.name ?? (typeof query === "string" ? query.trim().slice(0, 1000) : "");
  const categoryName = source === "category" ? categories.find(({ image }) => image === category)?.name : undefined;

  return (
    <main className="container-wide section-pad quote-page" id="contenido" tabIndex={-1}>
      <Link className="text-link" href="/"><span className="bridge-label">Volvé al inicio</span></Link>
      <p className="eyebrow mt-5">{localProduct ? "Entrega inmediata" : "Cotización"}</p>
      <h1>{localProduct ? "Prepará tu consulta" : "Solicitá un producto"}</h1>
      <p className="lead">{localProduct ? "Confirmá cuál es el producto que te interesa y agregá la talla, el color o el modelo si corresponde." : "Compartí el enlace o contanos qué querés traer. Agregá la talla, el color o el modelo cuando corresponda."}</p>
      {categoryName && <p className="mt-3">Categoría: <strong>{categoryName}</strong></p>}
      <div className="quote-card">
        <p className="quote-notice" id="quote-note">
          {localProduct
            ? "La disponibilidad está por confirmar. Podés preparar y copiar tu consulta. El envío desde la web todavía no está habilitado."
            : "Por el momento podés preparar y copiar tu solicitud. El envío de solicitudes todavía no está habilitado."}
        </p>
        <noscript>
          <style>{"#quote-form { display: none; }"}</style>
          <p className="mt-4">Activá JavaScript para revisar y copiar los datos de tu {localProduct ? "consulta" : "solicitud"}.</p>
        </noscript>
        <QuoteForm key={JSON.stringify([initialQuery, categoryName, localProduct?.id])} initialQuery={initialQuery} category={categoryName} availability={Boolean(localProduct)} />
      </div>
    </main>
  );
}
