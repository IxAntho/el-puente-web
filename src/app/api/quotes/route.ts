import { QuoteBodyError, readQuoteBody } from "../../../lib/quotes/request-body";
import { checkQuoteDuplicate, checkQuoteRate, isSameOriginQuote } from "../../../lib/quotes/security";
import type { QuoteResponse } from "../../../lib/quotes/shared";
import { prepareQuoteMessage, validateQuote } from "../../../lib/quotes/validation";
import { getPublicCatalog } from "../../../lib/cms/public";

export const runtime = "nodejs";

const unavailable = "Por ahora no pudimos preparar tu borrador. Intentá de nuevo o escribinos por WhatsApp.";
const limited = "Hiciste varias solicitudes seguidas. Esperá un momento y volvé a intentar.";
const requestIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function reply(body: QuoteResponse, status = 200, retryAfter?: number) {
  return Response.json(body, {
    status,
    headers: retryAfter ? { "Retry-After": String(retryAfter) } : undefined,
  });
}

export async function POST(request: Request) {
  try {
    if (!isSameOriginQuote(request)) return reply({ ok: false, message: "Abrí el formulario desde el sitio de El Puente." }, 403);

    const rate = checkQuoteRate(request);
    if (rate.unavailable) return reply({ ok: false, message: unavailable }, 503);
    if (rate.retryAfter) return reply({ ok: false, message: limited }, 429, rate.retryAfter);

    const requestId = request.headers.get("x-quote-request-id");
    if (!requestId || !requestIdPattern.test(requestId)) {
      return reply({ ok: false, message: "Volvé a abrir el formulario para preparar tu solicitud." }, 400);
    }

    const payload = await readQuoteBody(request);
    const quote = payload && typeof payload === "object" && "quote" in payload ? payload.quote : undefined;
    const hasCatalogContext = quote && typeof quote === "object" && "service" in quote && quote.service === "clientes"
      && ("product" in quote || "category" in quote);
    const catalog = hasCatalogContext ? await getPublicCatalog() : undefined;
    const result = validateQuote(payload, catalog);
    if (!result.ok) return reply(result, 400);

    const duplicate = checkQuoteDuplicate(requestId.toLowerCase(), JSON.stringify(result.quote));
    if (duplicate === "full") return reply({ ok: false, message: limited }, 429, 60);
    if (duplicate === "conflict") {
      return reply({ ok: false, message: "Revisá los datos y volvé a preparar tu solicitud." }, 409);
    }

    return reply({ ok: true, draft: prepareQuoteMessage(result.quote, catalog) });
  } catch (error) {
    if (error instanceof QuoteBodyError) return reply({ ok: false, message: error.message }, error.status);
    console.error("[quote] draft_preparation_failed");
    return reply({ ok: false, message: unavailable }, 503);
  }
}
