import { services } from "../../data/services";
import type { PublicCatalog } from "../cms/assets";

export type QuoteSearchParams = Partial<Record<"source" | "category" | "product" | "service", string | string[]>>;

export function resolveQuoteContext({ source, category, product, service }: QuoteSearchParams, catalog: PublicCatalog) {
  const localProduct = source === "local-delivery" ? catalog.recommendations.find(({ id }) => id === product) : undefined;
  const selectedService = !localProduct ? services.find(({ id }) => id === service) : undefined;
  const activeService = selectedService?.id ?? "clientes";
  const selectedCategory = activeService === "clientes" && source === "category"
    ? catalog.categories.find(({ id }) => id === category) : undefined;
  return { localProduct, selectedService, activeService, selectedCategory };
}
