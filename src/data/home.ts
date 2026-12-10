export const navigation = [
  { label: "Servicios", id: "servicios", group: "service", primary: true },
  { label: "Explorá", id: "explorar", group: "market", primary: true },
  { label: "Entrega inmediata", id: "entrega-inmediata", group: "market", primary: true },
  { label: "Oportunidades", id: "oportunidades", group: "market", primary: false },
  { label: "Calendario", id: "calendario", group: "market", primary: false },
  { label: "Cómo funciona", id: "como-funciona", group: "service", primary: true },
  { label: "Beneficios", id: "beneficios", group: "service", primary: true },
  { label: "Envíos", id: "envios", group: "service", primary: false },
  { label: "Sobre El Puente", id: "nosotros", group: "service", primary: false },
] as const;

export const categories = [
  {
    name: "Ropa y calzado",
    image: "shoes",
    photo: { src: "/images/homepage/shoes.webp", width: 720, height: 500, sizes: "(min-width: 800px) 54vw, 92vw" },
    description: "Buscá ese par que te pondrías con todo. Antes de elegir, revisá la guía de tallas de la marca.",
  },
  {
    name: "Belleza y cuidado personal",
    image: "beauty",
    photo: { src: "/images/homepage/skincare-finds.webp", width: 820, height: 615, sizes: "(min-width: 800px) 22vw, 42vw" },
    description: "Un ratito para tu rutina o un detalle para regalar. Elegí el tono y la presentación que querés. Al cotizar revisamos si se puede importar.",
  },
  {
    name: "Accesorios de uso diario",
    image: "everyday",
    photo: { src: "/images/products/IMG-POwalaBottle1.png", width: 941, height: 1672, sizes: "(min-width: 800px) 22vw, 44vw" },
    description: "Una botella para el camino o un bolso para el día entero. Fijate en la capacidad, el peso y las medidas.",
  },
] as const;

export const retailers = [
  { name: "Amazon", image: "amazon", href: "https://www.amazon.com/", width: 232, height: 78 },
  { name: "Target", image: "target", href: "https://www.target.com/", width: 57, height: 80 },
  { name: "Nike", image: "nike", href: "https://www.nike.com/", width: 153, height: 80 },
  { name: "Sephora", image: "sephora", href: "https://www.sephora.com/", width: 232, height: 31 },
  { name: "Adidas", image: "adidas", href: "https://www.adidas.com/us", width: 135, height: 80 },
] as const;

export const process = [
  ["Encontrá tu producto", "Guardá el enlace o anotá la marca y el modelo."],
  ["Pedí una cotización", "Compartí los detalles para que podamos evaluar la compra y la importación."],
  ["Confirmá la compra", "Revisá la cotización y decidí si querés avanzar."],
  ["Lo importamos", "El Puente coordina la compra y la importación a Guatemala."],
  ["Recibí tu pedido", "Coordinamos la entrega según lo acordado."],
] as const;
