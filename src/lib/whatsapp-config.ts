import "server-only";

import { whatsappBusinessNumber } from "../data/brand";
import { buildWhatsAppLink, getWhatsAppMessage, normalizeWhatsAppNumber, whatsappContactHref, whatsappExternalLink, type WhatsAppContext } from "./whatsapp";

const configuredNumber = process.env.EL_PUENTE_WHATSAPP_NUMBER?.trim() || whatsappBusinessNumber;
export const whatsappNumber = normalizeWhatsAppNumber(configuredNumber);
if (!whatsappNumber) {
  throw new Error("EL_PUENTE_WHATSAPP_NUMBER must contain the verified international WhatsApp number.");
}

// These links contain public consultation templates only.
export function whatsappContact(context: WhatsAppContext, publicProductName?: string) {
  return {
    ...whatsappExternalLink,
    href: buildWhatsAppLink(whatsappNumber, getWhatsAppMessage(context, publicProductName)) ?? whatsappContactHref,
    "data-whatsapp-intent": "contact_open",
    "data-whatsapp-context": context,
  } as const;
}
