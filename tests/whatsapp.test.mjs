import assert from "node:assert/strict";
import { test } from "node:test";
import { buildWhatsAppLink, getWhatsAppMessage, normalizeWhatsAppNumber, whatsappContactHref } from "../src/lib/whatsapp.ts";
import { hasSensitiveQuoteText } from "../src/lib/quotes/whatsapp-privacy.ts";

// Reserved fictional number used only for local assertions.
const number = "12025550142";

test("Validates the configured international number", () => {
  assert.equal(normalizeWhatsAppNumber(` +${number} `), number);
  assert.equal(normalizeWhatsAppNumber("0012025550142"), undefined);
  assert.equal(normalizeWhatsAppNumber("+1 (202) 555-0142"), undefined);
  assert.equal(normalizeWhatsAppNumber("123456"), undefined);
  assert.equal(buildWhatsAppLink(undefined, "Consulta"), undefined);
  assert.equal(new URL(whatsappContactHref).searchParams.has("text"), false);
});

test("Uses the approved templates and public product name", () => {
  const templates = {
    clientes: "¡Hola, El Puente! Me interesa comprar un producto de Estados Unidos. ¿Me ayudan a cotizarlo?",
    casillero: "¡Hola, El Puente! Quiero realizar mis propias compras en Estados Unidos. Me gustaría conocer cómo funciona su servicio de casillero.",
    negocios: "¡Hola, El Puente! Me interesa conocer las oportunidades de compra e importación para mi negocio.",
    "entrega-inmediata": "¡Hola, El Puente! Me interesa conocer más sobre los productos que tienen disponibles para entrega inmediata.",
    lealtad: "¡Hola, El Puente! Me gustaría conocer cómo funciona su programa de lealtad y referidos.",
  };
  for (const [context, expected] of Object.entries(templates)) {
    assert.equal(getWhatsAppMessage(context), expected);
    assert.equal(new URL(buildWhatsAppLink(number, expected)).searchParams.get("text"), expected);
  }
  assert.match(getWhatsAppMessage("entrega-inmediata", "Starface"), /Starface.*disponible para entrega inmediata/);
});

test("Preserves the recipient, Spanish accents, line breaks and reserved URL characters", () => {
  const text = "¡Hola!\nPaquete: té & café\nVariante: tamaño grande # 2\nEnlace: https://example.com/?color=azul+marino";
  const url = new URL(buildWhatsAppLink(number, text));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, `/${number}`);
  assert.equal(url.searchParams.get("text"), text);
  assert.deepEqual([...url.searchParams.keys()], ["text"]);
});

test("Keeps long compatible drafts whole and falls back at the encoded URL budget", () => {
  const long = "Línea de cotización.\n".repeat(200);
  assert.equal(new URL(buildWhatsAppLink(number, long)).searchParams.get("text"), long);
  assert.equal(buildWhatsAppLink(number, "ñ".repeat(1500)), undefined);
});

test("Recognizes sensitive details in plain text and product-link parameters", () => {
  assert.equal(hasSensitiveQuoteText("Paquete: productos de oficina\nCódigo de referido: PRUEBA-123"), false);
  assert.equal(hasSensitiveQuoteText("Dirección de entrega: ejemplo"), true);
  assert.equal(hasSensitiveQuoteText("Contraseña: ejemplo"), true);
  assert.equal(hasSensitiveQuoteText("Teléfono: dato de prueba"), true);
  assert.equal(hasSensitiveQuoteText("Enlace: https://example.com/?email=ejemplo%40example.invalid"), true);
});
