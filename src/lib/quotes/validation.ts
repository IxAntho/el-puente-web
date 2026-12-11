import "server-only";

import { z } from "zod";
import { services } from "../../data/services";
import type { PublicCatalog } from "../cms/assets";
import { isProductLink, quoteFieldLimits, type QuoteField, type QuoteValues } from "./shared";

const invalidFields = "Revisá los datos de tu solicitud.";

function quoteText(field: QuoteField, { required, multiline = false }: { required?: string; multiline?: boolean } = {}) {
  const max = quoteFieldLimits[field];
  return z.string({ error: "Ingresá un texto válido." })
    .transform((text) => text.replace(/\r\n?/g, "\n").trim().normalize("NFC"))
    .pipe(z.string().max(max, `Ingresá hasta ${max} caracteres.`))
    .refine((text) => [...text].every((character) => {
      const code = character.codePointAt(0)!;
      return (multiline && (code === 9 || code === 10)) ||
        (code >= 32 && (code < 127 || code > 159) && !/[\u200b-\u200f\u2028-\u202e\u2060-\u206f\ud800-\udfff\ufeff]/u.test(character));
    }), "Revisá el texto y quitá los caracteres no válidos.")
    .refine((text) => !required || text.length > 0, required);
}

function optionalMeasure(field: "length" | "width" | "height" | "weight") {
  return quoteText(field).refine((text) => {
    if (!text) return true;
    const value = Number(text.replace(",", "."));
    return /^\d{1,5}(?:[.,]\d{1,2})?$/.test(text) && value > 0;
  }, "Ingresá un número mayor que cero, con hasta dos decimales.").optional();
}

const personal = z.strictObject({
  service: z.literal("clientes"),
  description: quoteText("description", { multiline: true }).optional(),
  link: quoteText("link").refine((text) => !text || isProductLink(text), "Ingresá un enlace válido que empiece con https:// o http://.").optional(),
  variant: quoteText("variant").optional(),
  quantity: quoteText("quantity")
    .refine((text) => /^\d{1,3}$/.test(text) && Number(text) > 0, "Ingresá una cantidad entera entre 1 y 999.")
    .transform((text) => String(Number(text))),
  referral: quoteText("referral").optional(),
  category: z.string().max(80).optional(),
  product: z.string().max(80).optional(),
});

const locker = z.strictObject({
  service: z.literal("casillero"),
  description: quoteText("description", { required: "Contanos qué querés enviar.", multiline: true }),
  length: optionalMeasure("length"),
  width: optionalMeasure("width"),
  height: optionalMeasure("height"),
  weight: optionalMeasure("weight"),
  shipmentDetails: quoteText("shipmentDetails", { multiline: true }).optional(),
});

const business = z.strictObject({
  service: z.literal("negocios"),
  businessName: quoteText("businessName", { required: "Ingresá el nombre de tu negocio." }),
  description: quoteText("description", { required: "Indicá los productos o insumos que necesitás.", multiline: true }),
  estimatedQuantities: quoteText("estimatedQuantities", { required: "Indicá las cantidades aproximadas." }),
  needs: quoteText("needs", { required: "Contanos qué necesita tu negocio.", multiline: true }),
});

const quoteSchema = z.discriminatedUnion("service", [personal, locker, business]).superRefine((quote, ctx) => {
  if (quote.service === "clientes" && !quote.description && !quote.link) {
    ctx.addIssue({ code: "custom", path: ["description"], message: "Escribí el nombre del producto o agregá su enlace." });
  }
});

const envelope = z.strictObject({ quote: z.unknown(), contactWebsite: z.literal("").optional() });

export function validateQuote(payload: unknown, catalog?: PublicCatalog) {
  const parsed = envelope.safeParse(payload);
  if (!parsed.success) return { ok: false, message: invalidFields } as const;
  const validated = quoteSchema.safeParse(parsed.data.quote);
  if (validated.success) {
    const quote = validated.data;
    if (quote.service === "clientes") {
      const staleCategory = quote.category !== undefined && !catalog?.categories.some(({ id }) => id === quote.category);
      const staleProduct = quote.product !== undefined && !catalog?.recommendations.some(({ id }) => id === quote.product);
      if (staleCategory || staleProduct) {
        return { ok: false, message: "Volvé a abrir el formulario para actualizar la selección." } as const;
      }
    }
    return { ok: true, quote } as const;
  }

  const fields: QuoteValues = {};
  for (const issue of validated.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && Object.hasOwn(quoteFieldLimits, key)) {
      fields[key as QuoteField] ??= issue.message;
    }
  }
  return { ok: false, message: invalidFields, fields } as const;
}

function measure(text: string | undefined, unit: string) {
  return text ? `${text.replace(".", ",")} ${unit}` : undefined;
}

export function prepareQuoteMessage(quote: z.infer<typeof quoteSchema>, catalog?: PublicCatalog) {
  const service = services.find(({ id }) => id === quote.service)!;
  const selectedProduct = quote.service === "clientes" ? catalog?.recommendations.find(({ id }) => id === quote.product) : undefined;
  const intro = service.inquiry?.draftIntro ?? (selectedProduct
    ? "Hola, El Puente. Quisiera confirmar si este producto está disponible y conocer las opciones de entrega en Guatemala."
    : "Hola, El Puente. Quiero solicitar una cotización.");
  const lines = [intro, ""];

  function add(label: string, value: string | undefined) {
    if (value) lines.push(`${label}: ${value.replaceAll("\n", "\n  ")}`);
  }

  add("Servicio", service.label);
  switch (quote.service) {
    case "clientes":
      if (selectedProduct?.name !== quote.description) add("Producto de la selección", selectedProduct?.name);
      add("Producto", quote.description);
      add("Enlace", quote.link);
      add("Categoría", catalog?.categories.find(({ id }) => id === quote.category)?.name);
      add("Variante", quote.variant);
      add("Cantidad", quote.quantity);
      add("Código de referido", quote.referral);
      break;
    case "casillero":
      add("Paquete", quote.description);
      add("Largo estimado", measure(quote.length, "cm"));
      add("Ancho estimado", measure(quote.width, "cm"));
      add("Alto estimado", measure(quote.height, "cm"));
      add("Peso estimado", measure(quote.weight, "lb"));
      add("Detalles del envío", quote.shipmentDetails);
      break;
    case "negocios":
      add("Negocio", quote.businessName);
      add("Productos o insumos", quote.description);
      add("Cantidades estimadas", quote.estimatedQuantities);
      add("Necesidades del negocio", quote.needs);
      break;
  }
  return lines.join("\n");
}
