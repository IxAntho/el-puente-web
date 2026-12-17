import "server-only";

const maxBytes = 12 * 1024;
const maxReadTime = 5000;

export class QuoteBodyError extends Error {
  constructor(public readonly status: 400 | 408 | 413 | 415, message: string) {
    super(message);
  }
}

export async function readQuoteBody(request: Request): Promise<unknown> {
  const media = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  const encoding = request.headers.get("content-encoding");
  if (media !== "application/json" || (encoding && encoding.toLowerCase() !== "identity")) {
    throw new QuoteBodyError(415, "El formato de la solicitud no es válido.");
  }

  const length = request.headers.get("content-length");
  if (length !== null && !/^\d+$/.test(length)) throw new QuoteBodyError(400, "Revisá los datos de tu solicitud.");
  if (length && Number(length) > maxBytes) throw new QuoteBodyError(413, "La solicitud es demasiado larga.");
  if (!request.body) throw new QuoteBodyError(400, "Revisá los datos de tu solicitud.");

  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let body = "";
  let size = 0;
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    void reader.cancel().catch(() => {});
  }, maxReadTime);

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (timedOut) throw new QuoteBodyError(408, "No pudimos leer la solicitud a tiempo. Intentá de nuevo.");
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        void reader.cancel().catch(() => {});
        throw new QuoteBodyError(413, "La solicitud es demasiado larga.");
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch (error) {
    if (error instanceof QuoteBodyError) throw error;
    throw new QuoteBodyError(400, "Revisá los datos de tu solicitud.");
  } finally {
    clearTimeout(timer);
    reader.releaseLock();
  }
}
