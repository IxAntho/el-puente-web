"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ServiceId, ServiceInquiry } from "../../data/services";
import { trackAnalytics } from "../../lib/analytics/client";
import { clearQuoteProduct, readQuoteProduct } from "../../lib/quotes/prefill";
import { isProductLink, quoteFieldLimits, type QuoteFailure, type QuoteField, type QuoteResponse, type QuoteValues } from "../../lib/quotes/shared";
import { whatsappExternalLink, type WhatsAppContext } from "../../lib/whatsapp";
import { QuoteReview } from "./quote-review";

type Field = {
  name: QuoteField;
  label: string;
  optional?: string;
  required?: boolean;
  rows?: number;
  type?: "text" | "url" | "number";
  inputMode?: "decimal" | "numeric";
};

const personalFields: Field[] = [
  { name: "description", label: "Nombre o descripción", rows: 3 },
  { name: "link", label: "Enlace del producto", optional: "si lo tenés", type: "url" },
  { name: "variant", label: "Talla, color o modelo", optional: "opcional" },
  { name: "quantity", label: "Cantidad", required: true, type: "number", inputMode: "numeric" },
  { name: "referral", label: "Código de referido", optional: "opcional" },
];

const packageMeasures: Field[] = [
  { name: "length", label: "Largo", inputMode: "decimal" },
  { name: "width", label: "Ancho", inputMode: "decimal" },
  { name: "height", label: "Alto", inputMode: "decimal" },
];

const packageDetails: Field[] = [
  { name: "weight", label: "Peso estimado en libras", optional: "si lo sabés", inputMode: "decimal" },
  { name: "shipmentDetails", label: "Otros datos del envío", optional: "opcional", rows: 2 },
];

type QuoteFormProps = {
  service: ServiceId;
  productName?: string;
  product?: string;
  category?: string;
  fromQuickRequest: boolean;
  inquiry?: ServiceInquiry;
  whatsappHref: string;
  whatsappNumber?: string;
  whatsappContext: WhatsAppContext;
};

const connectionError: QuoteFailure = {
  ok: false,
  message: "No pudimos preparar tu borrador. Intentá de nuevo o escribinos por WhatsApp.",
};

function FieldControl({ field, value, error, onChange }: {
  field: Field;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const { name, label, optional, required, rows, type = "text", inputMode } = field;
  const id = `quote-${name}`;
  const props = {
    id,
    value,
    required,
    maxLength: quoteFieldLimits[name],
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };

  return (
    <div>
      <label htmlFor={id}>{label}{optional && <span> ({optional})</span>}</label>
      {rows ? (
        <textarea {...props} rows={rows} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input {...props} type={type} inputMode={inputMode}
          min={type === "number" ? 1 : undefined} max={type === "number" ? 999 : undefined}
          onChange={(event) => onChange(event.target.value)} />
      )}
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

export function QuoteForm({ service, productName, product, category, fromQuickRequest, inquiry, whatsappHref, whatsappNumber, whatsappContext }: QuoteFormProps) {
  const [quickProduct] = useState(() => fromQuickRequest ? readQuoteProduct() : "");
  const [fields, setFields] = useState<QuoteValues>(() => {
    const initial = productName ?? quickProduct;
    return quickProduct && isProductLink(initial) ? { link: initial, quantity: "1" } : { description: initial, quantity: "1" };
  });
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<QuoteFailure | null>(null);
  const [draft, setDraft] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const formError = useRef<HTMLParagraphElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const editing = useRef(false);
  const submitting = useRef(false);
  const started = useRef(false);
  const requestId = useRef<string | null>(null);
  const analyticsContext = { service, product, category };

  const isInquiry = service !== "clientes" || Boolean(product);
  const lockerDescription: Field = { name: "description", label: inquiry?.fieldLabel ?? "¿Qué querés enviar?", required: true, rows: 3 };
  const businessFields: Field[] = [
    { name: "businessName", label: "Nombre del negocio", required: true },
    { name: "description", label: "Productos o insumos que necesitás", required: true, rows: 3 },
    { name: "estimatedQuantities", label: "Cantidades estimadas", required: true },
    { name: "needs", label: inquiry?.fieldLabel ?? "¿Qué necesita tu negocio?", required: true, rows: 3 },
  ];
  const activeFields = service === "clientes" ? personalFields : service === "negocios" ? businessFields
    : [lockerDescription, ...packageMeasures, ...packageDetails];

  useEffect(() => {
    if (fromQuickRequest) {
      clearQuoteProduct();
      document.getElementById("contenido")?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (window.location.hash.startsWith("#producto=")) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
  }, [fromQuickRequest]);

  useEffect(() => {
    if (!draft && editing.current) {
      form.current?.querySelector<HTMLElement>("#quote-description")?.focus();
      editing.current = false;
    }
  }, [draft]);

  useEffect(() => {
    if (!feedback || pending) return;
    const target = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? formError.current;
    target?.focus();
  }, [feedback, pending]);

  async function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    recordStart();
    submitting.current = true;
    setPending(true);
    setFeedback(null);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);

    try {
      requestId.current ??= crypto.randomUUID();
      const values = Object.fromEntries(activeFields.map(({ name }) => [name, fields[name] ?? ""]));
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Quote-Request-Id": requestId.current },
        cache: "no-store",
        signal: controller.signal,
        body: JSON.stringify({
          quote: { ...values, service, ...(service === "clientes" ? { product, category } : {}) },
          contactWebsite: honeypot.current?.value ?? "",
        }),
      });
      const result: QuoteResponse = await response.json();
      if (response.ok && result.ok && typeof result.draft === "string") {
        trackAnalytics("quote_validated", { ...analyticsContext, placement: "quote-form" }, analyticsContext);
        setDraft(result.draft);
      } else {
        if (response.status === 400 && !result.ok && result.fields) {
          trackAnalytics("quote_validation_failed", { ...analyticsContext, placement: "quote-form", outcome: "invalid" }, analyticsContext);
        }
        if (response.status === 409) requestId.current = null;
        setFeedback(!result.ok && typeof result.message === "string" ? result : connectionError);
      }
    } catch {
      setFeedback(connectionError);
    } finally {
      window.clearTimeout(timeout);
      submitting.current = false;
      setPending(false);
    }
  }

  function recordStart() {
    if (started.current) return;
    started.current = true;
    trackAnalytics("quote_started", { ...analyticsContext, placement: "quote-form" }, analyticsContext);
  }

  function renderField(field: Field) {
    return (
      <FieldControl key={field.name} field={field} value={fields[field.name] ?? ""} error={feedback?.fields?.[field.name]}
        onChange={(value) => {
          recordStart();
          requestId.current = null;
          setFields((current) => ({ ...current, [field.name]: value }));
          setFeedback(null);
        }} />
    );
  }

  return (
    <div className="mt-5">
      <form
        ref={form}
        className="quote-form"
        id="quote-form"
        method="post"
        onSubmit={review}
        noValidate
        autoComplete="off"
        hidden={Boolean(draft)}
        aria-busy={pending}
        aria-describedby="quote-note quote-privacy"
      >
        <p id="quote-privacy">Compartí solo los datos de la compra o del envío. Guardá las direcciones y los datos de pago para coordinarlos por el canal oficial.</p>
        {feedback && (
          <div>
            <p ref={formError} className="field-error" role="alert" tabIndex={-1}>{feedback.message}</p>
            <a className="text-link" href={whatsappHref} {...whatsappExternalLink} data-whatsapp-intent="contact_open"
              data-whatsapp-context={whatsappContext} data-analytics-placement="quote-form">
              <span className="bridge-label">Escribinos por WhatsApp</span><span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </div>
        )}
        <fieldset disabled={pending} className="contents">
          <div hidden>
            <label htmlFor="quote-contact-website">Dejá este campo vacío</label>
            <input ref={honeypot} id="quote-contact-website" tabIndex={-1} autoComplete="off" />
          </div>
          {service === "casillero" ? (
            <>
              {renderField(lockerDescription)}
              <fieldset>
                <legend className="font-semibold">Medidas estimadas en centímetros <span className="font-normal">(si las sabés)</span></legend>
                <div className="quote-measures">{packageMeasures.map(renderField)}</div>
              </fieldset>
              {packageDetails.map(renderField)}
            </>
          ) : activeFields.map(renderField)}
          <button className="button" type="submit" disabled={pending}>
            {pending ? "Preparando tu borrador…" : isInquiry ? "Revisá tu consulta" : "Revisá tu solicitud"}
          </button>
        </fieldset>
      </form>
      <p className="sr-only" role="status">{pending ? "Preparando tu borrador…" : ""}</p>

      {draft && (
        <QuoteReview
          draft={draft}
          isInquiry={isInquiry}
          number={whatsappNumber}
          context={whatsappContext}
          analyticsContext={analyticsContext}
          onEdit={() => {
            trackAnalytics("quote_edited", { ...analyticsContext, placement: "quote-review" }, analyticsContext);
            editing.current = true;
            setDraft("");
          }}
        />
      )}
    </div>
  );
}
