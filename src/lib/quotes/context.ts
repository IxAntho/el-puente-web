import { categories } from "../../data/home";
import { localDeliveryProducts } from "../../data/local-delivery";
import { services } from "../../data/services";

export type QuoteSearchParams = Partial<Record<"source" | "category" | "product" | "service", string | string[]>>;

export function resolveQuoteContext({ source, category, product, service }: QuoteSearchParams) {
  const localProduct = source === "local-delivery" ? localDeliveryProducts.find(({ id }) => id === product) : undefined;
  const selectedService = !localProduct ? services.find(({ id }) => id === service) : undefined;
  const activeService = selectedService?.id ?? "clientes";
  const selectedCategory = activeService === "clientes" && source === "category"
    ? categories.find(({ image }) => image === category) : undefined;
  return { localProduct, selectedService, activeService, selectedCategory };
}
