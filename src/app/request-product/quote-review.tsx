"use client";

import { useEffect, useRef, useState } from "react";
import type { ServiceId } from "../../data/services";
import { trackAnalytics } from "../../lib/analytics/client";
import { hasSensitiveQuoteText } from "../../lib/quotes/whatsapp-privacy";
import { buildWhatsAppLink, whatsappContactHref, whatsappExternalLink, type WhatsAppContext } from "../../lib/whatsapp";

function openWhatsApp(href: string) {
  // A detached anchor keeps the personalized URL out of page markup and prefetching.
  const link = document.createElement("a");
  Object.assign(link, whatsappExternalLink, { href });
  link.click();
}

export function QuoteReview({ draft, isInquiry, number, context, analyticsContext, onEdit }: {
  draft: string;
  isInquiry: boolean;
  number?: string;
  context: WhatsAppContext;
  analyticsContext: { service: ServiceId; product?: string; category?: string };
  onEdit: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const draftText = useRef<HTMLTextAreaElement>(null);
  const [handoff, setHandoff] = useState<"attempted" | "long" | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const sensitive = hasSensitiveQuoteText(draft);
  const manual = !number || handoff === "long";

  useEffect(() => heading.current?.focus(), []);

  function recordHandoff(handoff: "draft" | "manual") {
    trackAnalytics("whatsapp_opened", { ...analyticsContext, placement: "quote-review", handoff }, analyticsContext);
  }

  function continueInWhatsApp() {
    if (manual || sensitive) {
      openWhatsApp(whatsappContactHref);
      recordHandoff("manual");
      return;
    }

    const href = buildWhatsAppLink(number, draft);
    if (!href) {
      setHandoff("long");
      return;
    }

    openWhatsApp(href);
    recordHandoff("draft");
    setHandoff("attempted");
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Copiaste el borrador.");
    } catch {
      draftText.current?.focus();
      draftText.current?.select();
      setCopyStatus("Seleccionamos el texto para que podás copiarlo.");
    }
  }

  return (
    <div className="quote-review">
      <h2 ref={heading} tabIndex={-1}>Tu borrador está listo</h2>
      <p id="quote-send-note">Revisá el mensaje y confirmá el envío dentro de WhatsApp.</p>
      <div>
        <label htmlFor="quote-text">{isInquiry ? "Texto de la consulta" : "Texto de la solicitud"}</label>
        <textarea ref={draftText} id="quote-text" value={draft} rows={7} readOnly />
      </div>
      {sensitive && (
        <p id="quote-private-note">Quitá los datos personales o de pago para llevar el borrador a WhatsApp. También podés abrir el chat sin el borrador.</p>
      )}
      <div className="quote-actions">
        <button
          className="button"
          type="button"
          onClick={continueInWhatsApp}
          aria-describedby={sensitive ? "quote-send-note quote-private-note" : "quote-send-note"}
          data-whatsapp-intent={manual || sensitive ? "contact_open" : "quote_handoff"}
          data-whatsapp-context={context}
        >
          Continuar en WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
        </button>
        <button className="text-link" type="button" onClick={onEdit}>
          <span className="bridge-label">Editar solicitud</span>
        </button>
      </div>
      {!sensitive && manual && (
        <div className="quote-fallback">
          <p role="status">{handoff === "long" ? "El mensaje es largo para abrirlo en el enlace. Copialo y pegalo en el chat." : "Copiá el borrador si querés pegarlo al abrir el chat."}</p>
          <button className="text-link" type="button" onClick={copyDraft}><span className="bridge-label">Copiá el borrador</span></button>
        </div>
      )}
      {!sensitive && handoff === "attempted" && (
        <details className="quote-fallback">
          <summary>¿No se abrió WhatsApp con el mensaje?</summary>
          <p>Podés copiar el borrador, abrir el chat y pegarlo ahí.</p>
          <div className="quote-actions">
            <button className="text-link" type="button" onClick={copyDraft}><span className="bridge-label">Copiá el borrador</span></button>
            <a className="text-link" href={whatsappContactHref} {...whatsappExternalLink}
              data-whatsapp-intent="contact_open" data-whatsapp-context={context} onClick={() => recordHandoff("manual")}>
              <span className="bridge-label">Abrí el chat</span><span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </div>
        </details>
      )}
      <p className={copyStatus ? "font-semibold" : "sr-only"} role="status">{copyStatus}</p>
    </div>
  );
}
