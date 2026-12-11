import { socialChannels } from "../../data/brand";
import { categories } from "../../data/home";
import { localDeliveryProducts } from "../../data/local-delivery";
import { serviceIds } from "../../data/services";

const allowedValues = {
  service: serviceIds,
  category: categories.map(({ image }) => image),
  product: localDeliveryProducts.map(({ id }) => id),
  placement: [
    "services", "discovery", "immediate-delivery", "seasonal-guide", "referrals",
    "about", "footer", "policies", "quote-form", "quote-review",
  ],
  platform: socialChannels.map(({ id }) => id),
  season: ["fall", "winter", "summer"],
  outcome: ["invalid"],
  handoff: ["draft", "manual", "contact"],
} as const;

type Property = keyof typeof allowedValues;

const eventProperties = {
  service_selected: ["service", "placement"],
  product_interest: ["category", "placement"],
  immediate_delivery_interest: ["product", "placement"],
  seasonal_interest: ["season", "placement"],
  quote_started: ["service", "category", "product", "placement"],
  quote_validated: ["service", "category", "product", "placement"],
  quote_validation_failed: ["service", "category", "product", "placement", "outcome"],
  quote_edited: ["service", "category", "product", "placement"],
  whatsapp_opened: ["service", "category", "product", "placement", "handoff"],
  referral_interest: ["placement"],
  policies_viewed: [],
  social_link_clicked: ["platform", "placement"],
} as const satisfies Record<string, readonly Property[]>;

export type AnalyticsEvent = keyof typeof eventProperties;
export type AnalyticsPlacement = (typeof allowedValues)["placement"][number];
export type AnalyticsPath = "/" | "/politicas" | "/request-product";

type Input<Event extends AnalyticsEvent> = Partial<
  Record<(typeof eventProperties)[Event][number], string | undefined>
>;

// Renderers may authorize a generated identity from the current published catalog.
// Customer text and unverified search parameters never become catalog context.
export type PublicAnalyticsContext = { category?: string; product?: string };
const managedId = /^cms-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function analyticsPath(path: string): AnalyticsPath | undefined {
  if (path === "/" || path === "/politicas" || path === "/request-product") return path;
}

export function normalizeEvent(name: string, input: unknown, catalog?: PublicAnalyticsContext) {
  if (!Object.hasOwn(eventProperties, name) || !input || typeof input !== "object") return;
  const event = name as AnalyticsEvent;
  const properties: Record<string, string> = {};
  for (const key of eventProperties[event]) {
    const value = Object.hasOwn(input, key) ? (input as Record<string, unknown>)[key] : undefined;
    if (value === undefined) continue;
    if (typeof value !== "string") return;
    if (!(allowedValues[key] as readonly string[]).includes(value)
      && !((key === "category" || key === "product") && catalog?.[key] === value && managedId.test(value))) return;
    properties[key] = value;
  }
  return { event, properties };
}

export function analyticsAction<Event extends AnalyticsEvent>(name: Event, input: Input<Event>, catalog?: PublicAnalyticsContext) {
  const normalized = normalizeEvent(name, input, catalog);
  if (!normalized) return {};
  return {
    "data-analytics-event": normalized.event,
    "data-analytics-properties": JSON.stringify(normalized.properties),
    "data-analytics-category": catalog?.category && managedId.test(catalog.category) ? catalog.category : undefined,
    "data-analytics-product": catalog?.product && managedId.test(catalog.product) ? catalog.product : undefined,
  };
}
