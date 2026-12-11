export const whatsappContactHref = "https://api.whatsapp.com/message/33JQMVWFQLIGH1?app_absent=0&autoload=1";

export const whatsappExternalLink = { target: "_blank", rel: "noopener noreferrer", referrerPolicy: "no-referrer" } as const;

const messages = {
  clientes: "¡Hola, El Puente! Me interesa comprar un producto de Estados Unidos. ¿Me ayudan a cotizarlo?",
  casillero: "¡Hola, El Puente! Quiero realizar mis propias compras en Estados Unidos. Me gustaría conocer cómo funciona su servicio de casillero.",
  negocios: "¡Hola, El Puente! Me interesa conocer las oportunidades de compra e importación para mi negocio.",
  "entrega-inmediata": "¡Hola, El Puente! Me interesa conocer más sobre los productos que tienen disponibles para entrega inmediata.",
  lealtad: "¡Hola, El Puente! Me gustaría conocer cómo funciona su programa de lealtad y referidos.",
  contacto: "¡Hola, El Puente! Quisiera orientación para comprar en Estados Unidos y recibir mis compras en Guatemala.",
  soporte: "¡Hola, El Puente! Tengo una consulta sobre sus políticas comerciales o un pedido. ¿Me podrían orientar?",
} as const;

export type WhatsAppContext = keyof typeof messages;

export function getWhatsAppMessage(context: WhatsAppContext, publicProductName?: string) {
  if (context === "entrega-inmediata" && publicProductName) {
    return `¡Hola, El Puente! Me interesa ${publicProductName}. ¿Me ayudan a confirmar si está disponible para entrega inmediata?`;
  }
  return messages[context];
}

export function normalizeWhatsAppNumber(value: string) {
  const digits = value.trim().replace(/^\+/, "");
  return /^[1-9][0-9]{7,14}$/.test(digits) ? digits : undefined;
}

export function buildWhatsAppLink(number: string | undefined, message: string) {
  if (!number || normalizeWhatsAppNumber(number) !== number || !message.trim()) return undefined;

  const url = new URL(`https://wa.me/${number}`);
  url.searchParams.set("text", message);
  // Keep a conservative URL budget across browsers and WhatsApp clients.
  return url.href.length <= 8000 ? url.href : undefined;
}
