type CampaignPhoto = {
  file: string;
  width: number;
  height: number;
  crop: { x: number; y: number; width: number; height: number };
};

export type LocalDeliveryProduct = {
  id: string;
  name: string;
  description: string;
  photoAlt?: string;
  photo: CampaignPhoto;
};

// The campaign files are reference imagery. Crop out the historic commercial terms.
export const featuredLocalProduct = {
  id: "adidas-terrex",
  name: "Adidas Terrex",
  description: "¿Ya estás pensando en tu próxima caminata? Agregá tu talla al preparar la consulta.",
  photoAlt: "Tenis Adidas Terrex rosados sobre una roca",
  photo: {
    file: "IMG-terrex.png",
    width: 1122,
    height: 1402,
    crop: { x: 0, y: 660, width: 1122, height: 530 },
  },
} satisfies LocalDeliveryProduct;

export const beautyLocalProducts: LocalDeliveryProduct[] = [
  {
    id: "gisou-summer-fridays",
    name: "Gisou + Summer Fridays",
    description: "Un detalle para dedicarle un ratito a tu pelo y tus labios.",
    photo: {
      file: "El Puente EDIT_20260902_182712_0001.png",
      width: 1080,
      height: 1350,
      crop: { x: 295, y: 804, width: 666, height: 405 },
    },
  },
  {
    id: "frenshe-gisou",
    name: "Frenshe + Gisou",
    description: "Una idea de regalo para alguien que disfruta sus rituales de cuidado.",
    photo: {
      file: "El Puente EDIT_20260902_182712_0002.png",
      width: 1080,
      height: 1350,
      crop: { x: 36, y: 390, width: 560, height: 668 },
    },
  },
  {
    id: "elf-prep-set",
    name: "e.l.f. Prep Set",
    description: "Una opción para preparar tu maquillaje antes de salir.",
    photo: {
      file: "El Puente EDIT_20260902_182712_0003.png",
      width: 1080,
      height: 1350,
      crop: { x: 537, y: 443, width: 541, height: 708 },
    },
  },
  {
    id: "rare-beauty-elf",
    name: "Rare Beauty + e.l.f.",
    description: "Para esos días en los que querés sumarle un toque de color a tu rutina.",
    photo: {
      file: "El Puente EDIT_20260902_183200_0000.png",
      width: 1080,
      height: 1350,
      crop: { x: 453, y: 500, width: 594, height: 600 },
    },
  },
  {
    id: "starface",
    name: "Starface",
    description: "Parches con forma de estrella para darle un toque divertido a tu rutina.",
    photo: {
      file: "El Puente EDIT_20260902_182712_0000.png",
      width: 1080,
      height: 1350,
      crop: { x: 759, y: 920, width: 312, height: 245 },
    },
  },
];

export const localDeliveryProducts = [featuredLocalProduct, ...beautyLocalProducts];
