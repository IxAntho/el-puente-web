"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { whatsAppHref } from "../../data/brand";
import type { ServiceInquiry } from "../../data/services";

type Fields = {
  description: string;
  link: string;
  variant: string;
  quantity: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

type QuoteFieldsProps = {
  initialQuery: string;
  category?: string;
  availability: boolean;
  inquiry?: ServiceInquiry;
};

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readQuickProduct() {
  return new URLSearchParams(window.location.hash.slice(1)).get("producto")?.trim().slice(0, 1000) ?? "";
}

function emptyProduct() {
  return "";
}

function isProductLink(value: string) {
  if (!/^https?:\/\//i.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}

export function QuoteForm({ fromQuickRequest, ...props }: QuoteFieldsProps & { fromQuickRequest: boolean }) {
  const quickProduct = useSyncExternalStore(subscribeToHash, fromQuickRequest ? readQuickProduct : emptyProduct, emptyProduct);
  useEffect(() => {
    if (!quickProduct) return;
    document.getElementById("contenido")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [quickProduct]);

  const initialQuery = quickProduct || props.initialQuery;
  return <QuoteFields key={initialQuery} {...props} initialQuery={initialQuery} />;
}

function QuoteFields({ initialQuery, category, availability, inquiry }: QuoteFieldsProps) {
  const isInquiry = availability || Boolean(inquiry);
  const startsWithLink = !inquiry && isProductLink(initialQuery);
  const [fields, setFields] = useState<Fields>({
    description: startsWithLink ? "" : initialQuery,
    link: startsWithLink ? initialQuery : "",
    variant: "",
    quantity: "1",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const description = useRef<HTMLTextAreaElement>(null);
  const link = useRef<HTMLInputElement>(null);
  const quantity = useRef<HTMLInputElement>(null);
  const draftText = useRef<HTMLTextAreaElement>(null);
  const editing = useRef(false);

  useEffect(() => {
    if (draft) {
      reviewHeading.current?.focus();
    } else if (editing.current) {
      description.current?.focus();
      editing.current = false;
    }
  }, [draft]);

  function updateField(field: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const product = fields.description.trim();
    const website = fields.link.trim();
    const variant = fields.variant.trim();
    const units = Number(fields.quantity);
    const nextErrors: Errors = {};

    if (!product && !website) nextErrors.description = inquiry ? "Escribí qué necesitás para que podamos revisar tu consulta." : "Escribí el nombre del producto o agregá su enlace.";
    if (website && !isProductLink(website)) nextErrors.link = "Ingresá un enlace válido que empiece con https:// o http://.";
    if (!inquiry && (!Number.isInteger(units) || units < 1 || units > 999)) nextErrors.quantity = "Ingresá una cantidad entera entre 1 y 999.";
    setErrors(nextErrors);

    if (nextErrors.description) return description.current?.focus();
    if (nextErrors.link) return link.current?.focus();
    if (nextErrors.quantity) return quantity.current?.focus();

    const intro = inquiry?.draftIntro ?? (availability
      ? "Hola, El Puente. Quisiera confirmar si este producto está disponible y conocer las opciones de entrega en Guatemala."
      : "Hola, El Puente. Quiero solicitar una cotización.");
    const lines = [intro, ""];
    if (product) lines.push((inquiry ? "Detalles: " : "Producto: ") + product);
    if (website) lines.push("Enlace: " + website);
    if (category) lines.push("Categoría: " + category);
    if (variant) lines.push("Variante: " + variant);
    if (!inquiry) lines.push("Cantidad: " + units);
    setStatus("");
    setDraft(lines.join("\n"));
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Copiaste el borrador.");
    } catch {
      draftText.current?.focus();
      draftText.current?.select();
      setStatus("Seleccionamos el texto para que podás copiarlo.");
    }
  }

  return (
    <div className="mt-5">
      <form
        className="quote-form"
        id="quote-form"
        method="post"
        onSubmit={review}
        noValidate
        hidden={Boolean(draft)}
        aria-describedby="quote-note"
      >
        <div>
          <label htmlFor="product-description">{inquiry?.fieldLabel ?? "Nombre o descripción"}</label>
          <textarea
            ref={description}
            id="product-description"
            rows={3}
            maxLength={1000}
            value={fields.description}
            onChange={(event) => updateField("description", event.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? "description-error" : undefined}
          />
          {errors.description && <p className="field-error" id="description-error" role="alert">{errors.description}</p>}
        </div>
        {!inquiry && (
          <>
            <div>
              <label htmlFor="product-link">Enlace del producto <span>(si lo tenés)</span></label>
              <input
                ref={link}
                id="product-link"
                type="url"
                maxLength={1000}
                value={fields.link}
                onChange={(event) => updateField("link", event.target.value)}
                aria-invalid={Boolean(errors.link)}
                aria-describedby={errors.link ? "link-error" : undefined}
              />
              {errors.link && <p className="field-error" id="link-error" role="alert">{errors.link}</p>}
            </div>
            <div>
              <label htmlFor="variant">Talla, color o modelo <span>(opcional)</span></label>
              <input id="variant" maxLength={160} value={fields.variant} onChange={(event) => updateField("variant", event.target.value)} />
            </div>
            <div>
              <label htmlFor="quantity">Cantidad</label>
              <input
                ref={quantity}
                id="quantity"
                type="number"
                min={1}
                max={999}
                inputMode="numeric"
                required
                value={fields.quantity}
                onChange={(event) => updateField("quantity", event.target.value)}
                aria-invalid={Boolean(errors.quantity)}
                aria-describedby={errors.quantity ? "quantity-error" : undefined}
              />
              {errors.quantity && <p className="field-error" id="quantity-error" role="alert">{errors.quantity}</p>}
            </div>
          </>
        )}
        <button className="button" type="submit">{isInquiry ? "Revisá tu consulta" : "Revisá tu solicitud"}</button>
      </form>

      {draft && (
        <div className="quote-review">
          <h2 ref={reviewHeading} tabIndex={-1}>Tu borrador está listo</h2>
          <p>Copiá el borrador y pegalo en WhatsApp para enviarlo a El Puente.</p>
          <div>
            <label htmlFor="quote-text">{isInquiry ? "Texto de la consulta" : "Texto de la solicitud"}</label>
            <textarea ref={draftText} id="quote-text" value={draft} rows={7} readOnly />
          </div>
          <div className="quote-actions">
            <button className="button" type="button" onClick={copyDraft}>Copiá el borrador</button>
            <a className="text-link" href={whatsAppHref} target="_blank" rel="noopener noreferrer">
              <span className="bridge-label">Abrí WhatsApp</span><span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
            <button className="text-link" type="button" onClick={() => {
              editing.current = true;
              setDraft("");
            }}><span className="bridge-label">Editá los datos</span></button>
          </div>
          <p className="quote-status" role="status">{status}</p>
        </div>
      )}
    </div>
  );
}
