import { categories } from "../../data/home";
import { localDeliveryProducts, type LocalDeliveryProduct } from "../../data/local-delivery";
import { seasons } from "../../data/seasons";

export const contentKinds = ["category", "recommendation", "season"] as const;
export type ContentKind = (typeof contentKinds)[number];

export const contentLabels = {
  category: "Categorías",
  recommendation: "Recomendaciones",
  season: "Temporadas",
} satisfies Record<ContentKind, string>;

export const seasonLabels = { fall: "Otoño", winter: "Invierno", summer: "Verano" };
export type Season = keyof typeof seasonLabels;
export const seasonSlots = ["fall", "winter", "summer"] as const;

export type CategoryContent = {
  id: string;
  name: string;
  description: string;
  theme: (typeof categories)[number]["image"];
  photo: (typeof categories)[number]["photo"];
};

export type SeasonalContent = {
  id: Season;
  name: string;
  image: string;
  alt: string;
  title: string;
  description: string;
};

export type PublicCatalog = {
  categories: CategoryContent[];
  recommendations: LocalDeliveryProduct[];
  seasons: SeasonalContent[];
};

export const bundledCatalog: PublicCatalog = {
  categories: categories.map(({ image, ...data }) => ({ ...data, id: image, theme: image })),
  recommendations: localDeliveryProducts,
  seasons: [...seasons],
};

export const imageOptions = {
  category: categories.map(({ image, name }) => ({ key: image, label: name })),
  recommendation: localDeliveryProducts.map(({ id, name }) => ({ key: id, label: name })),
  season: seasons.map(({ id, name }) => ({ key: id, label: name })),
};
