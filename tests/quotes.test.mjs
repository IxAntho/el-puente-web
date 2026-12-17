import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { request } from "node:http";
import { test } from "node:test";

const origin = new URL(process.env.EL_PUENTE_QUOTE_TEST_URL ?? "http://localhost:3000");
assert.ok(origin.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname), "Run against a local server.");

const endpoint = new URL("/api/quotes", origin);
const useProxy = process.env.EL_PUENTE_QUOTE_TEST_PROXY === "1";
const personal = { service: "clientes", description: "Tenis color crema", quantity: "2" };
let nextFixtureAddress = 10;

function headers(requestId, extra = {}) {
  return {
    Origin: origin.origin,
    "Content-Type": "application/json",
    "X-Quote-Request-Id": requestId,
    ...(useProxy ? { "X-El-Puente-Client-Ip": `192.0.2.${nextFixtureAddress++}` } : {}),
    ...extra,
  };
}

async function post(quote, { requestId = randomUUID(), extra = {}, honeypot = "" } = {}) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: headers(requestId, extra),
    body: JSON.stringify({ quote, contactWebsite: honeypot }),
  });
  return { response, result: await response.json() };
}

test("Clientes prepares a private, structured WhatsApp draft", async () => {
  const { response, result } = await post({
    ...personal, link: "https://example.com/producto?color=crema", variant: "38",
    referral: "AMIGO-123", category: "shoes", product: "starface",
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control"), /private.*no-store/);
  assert.match(response.headers.get("content-security-policy"), /default-src 'none'/);
  assert.equal(response.headers.get("cross-origin-resource-policy"), "same-origin");
  assert.equal(response.headers.get("access-control-allow-origin"), null);
  assert.deepEqual(Object.keys(result).sort(), ["draft", "ok"]);
  assert.match(result.draft, /confirmar si este producto está disponible/);
  assert.match(result.draft, /Producto de la selección: Starface/);
  assert.match(result.draft, /Tenis color crema[\s\S]*Variante: 38[\s\S]*Cantidad: 2[\s\S]*Código de referido: AMIGO-123/);
});

test("Clientes accepts a link without a description", async () => {
  const { response, result } = await post({ service: "clientes", link: "https://example.com/p", quantity: "1" });
  assert.equal(response.status, 200);
  assert.match(result.draft, /Enlace: https:\/\/example.com\/p/);
});

test("Casillero normalizes decimal measures and keeps shipment details", async () => {
  const { response, result } = await post({
    service: "casillero", description: "Caja con libros", length: "32,5", width: "21", height: "12",
    weight: "2.3", shipmentDetails: "Un paquete\nYa fue despachado.",
  });
  assert.equal(response.status, 200);
  assert.match(result.draft, /Paquete: Caja con libros[\s\S]*32,5 cm[\s\S]*2,3 lb[\s\S]*Un paquete\n  Ya fue despachado/);
});

test("Casillero works when measures are unknown", async () => {
  const { response, result } = await post({ service: "casillero", description: "Caja con libros" });
  assert.equal(response.status, 200);
  assert.doesNotMatch(result.draft, /Largo|Ancho|Alto|Peso/);
});

test("Negocios keeps the business name, products, quantities and needs separate", async () => {
  const { response, result } = await post({
    service: "negocios", businessName: "Taller de prueba", description: "Filtros de repuesto",
    estimatedQuantities: "20 por mes", needs: "Abastecimiento recurrente",
  });
  assert.equal(response.status, 200);
  assert.match(result.draft, /Negocio: Taller de prueba[\s\S]*Filtros de repuesto[\s\S]*20 por mes[\s\S]*Abastecimiento recurrente/);
});

test("Rejects invalid fields and added properties without echoing input", async () => {
  const invalid = await post({ service: "clientes", quantity: "0", link: "ftp://example.com/catalogo" });
  assert.equal(invalid.response.status, 400);
  assert.ok(invalid.result.fields.quantity);
  assert.ok(invalid.result.fields.link);
  assert.doesNotMatch(JSON.stringify(invalid.result), /catalogo/);

  const marker = "dato-de-prueba-privado";
  const extra = await post({ ...personal, unexpected: marker });
  assert.equal(extra.response.status, 400);
  assert.doesNotMatch(JSON.stringify(extra.result), new RegExp(marker));

  const unsafe = await post({ ...personal, description: "Ejemplo\u202e de prueba" });
  assert.equal(unsafe.response.status, 400);
  assert.ok(unsafe.result.fields.description);
});

test("Requires business details and either a product description or link", async () => {
  const business = await post({ service: "negocios", businessName: "", description: "", estimatedQuantities: "", needs: "" });
  assert.equal(business.response.status, 400);
  assert.deepEqual(Object.keys(business.result.fields).sort(), ["businessName", "description", "estimatedQuantities", "needs"]);
  const product = await post({ service: "clientes", quantity: "1", description: " " });
  assert.equal(product.response.status, 400);
  assert.ok(product.result.fields.description);
});

test("Requires same origin, checks JSON type and rejects a filled spam field", async () => {
  assert.equal((await post(personal, { extra: { Origin: "https://example.com" } })).response.status, 403);
  assert.equal((await post(personal, { extra: { "Content-Type": "text/plain" } })).response.status, 415);
  const result = await post(personal, { honeypot: "filled" });
  assert.equal(result.response.status, 400);
  assert.equal(result.result.ok, false);
});

test("Oversized fixed-length and streamed bodies are rejected", async () => {
  const { response } = await post({ ...personal, description: "a".repeat(13 * 1024) });
  assert.equal(response.status, 413);

  const result = await new Promise((resolve, reject) => {
    const req = request(endpoint, { method: "POST", headers: headers(randomUUID()) }, (res) => {
      res.resume();
      res.on("end", () => resolve(res.statusCode));
    });
    req.on("error", reject);
    req.write("a".repeat(7 * 1024));
    req.end("a".repeat(6 * 1024));
  });
  assert.equal(result, 413);
});

test("The same request ID can safely retry, and changed content needs a new ID", async () => {
  const requestId = randomUUID();
  const [first, second] = await Promise.all([post(personal, { requestId }), post(personal, { requestId })]);
  assert.equal(first.response.status, 200);
  assert.equal(second.response.status, 200);
  assert.deepEqual(first.result, second.result);
  const changed = await post({ ...personal, quantity: "3" }, { requestId });
  assert.equal(changed.response.status, 409);
  assert.deepEqual(Object.keys(changed.result).sort(), ["message", "ok"]);
});

test("Legacy quote URLs redirect without serializing the text", async () => {
  const url = new URL("/request-product?query=legacy-private-fixture&service=casillero", origin);
  const response = await fetch(url, { redirect: "manual" });
  assert.equal(response.status, 307);
  assert.equal(new URL(response.headers.get("location"), origin).href, new URL("/request-product?service=casillero", origin).href);
  assert.match(response.headers.get("cache-control"), /no-store/);
  assert.doesNotMatch(await response.text(), /legacy-private-fixture/);
});

test("Ambiguous legacy context is omitted from the canonical redirect", async () => {
  const url = new URL("/request-product?query=legacy-private-fixture&service=casillero&service=negocios", origin);
  const response = await fetch(url, { redirect: "manual" });
  assert.equal(response.status, 307);
  assert.equal(new URL(response.headers.get("location"), origin).href, new URL("/request-product", origin).href);
});

test("Trusted ingress metadata and per-client quota", { skip: !useProxy }, async () => {
  const absent = await fetch(endpoint, {
    method: "POST",
    headers: { Origin: origin.origin, "Content-Type": "application/json", "X-Quote-Request-Id": randomUUID() },
    body: JSON.stringify({ quote: personal }),
  });
  assert.equal(absent.status, 503);
  const extra = { "X-El-Puente-Client-Ip": "192.0.2.200" };
  for (let index = 0; index < 12; index++) assert.equal((await post(personal, { extra })).response.status, 200);
  const limited = await post(personal, { extra });
  assert.equal(limited.response.status, 429);
  assert.ok(Number(limited.response.headers.get("retry-after")) > 0);
  assert.equal((await post(personal, { extra: { "X-El-Puente-Client-Ip": "192.0.2.201" } })).response.status, 200);
});
