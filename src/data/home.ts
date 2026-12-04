export const navigation = [
  { label: "Explorá", id: "explorar", group: "market", primary: true },
  { label: "Oportunidades", id: "oportunidades", group: "market", primary: false },
  { label: "Calendario", id: "calendario", group: "market", primary: false },
  { label: "Cómo funciona", id: "como-funciona", group: "service", primary: true },
  { label: "Guías", id: "guias", group: "market", primary: true },
  { label: "Envíos", id: "envios", group: "service", primary: false },
  { label: "Sobre El Puente", id: "nosotros", group: "service", primary: true },
] as const;

export const categories = [
  {
    name: "Ropa y calzado",
    image: "shoes",
    photo: { src: "shoes.webp", width: 720, height: 500, sizes: "(min-width: 800px) 54vw, 92vw" },
    description: "Compará modelos y revisá la guía de tallas de cada marca antes de elegir.",
  },
  {
    name: "Belleza y cuidado personal",
    image: "beauty",
    photo: { src: "skincare-finds.webp", width: 820, height: 615, sizes: "(min-width: 800px) 22vw, 42vw" },
    description: "Fijate en el tono, la presentación y el tamaño. Consultanos si se puede importar.",
  },
  {
    name: "Accesorios de uso diario",
    image: "everyday",
    photo: { src: "everyday.webp", width: 720, height: 500, sizes: "(min-width: 800px) 22vw, 42vw" },
    description: "Desde termos hasta bolsos. Revisá la capacidad, el peso y las medidas.",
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

export const guides = [
  {
    title: "Cómo comparar el costo total",
    detail: "Compará el precio final en Guatemala con el costo de compra en Estados Unidos más los cargos que apliquen. La moneda, el peso y las dimensiones pueden cambiar la comparación.",
  },
  {
    title: "Qué datos guardar antes de cotizar",
    detail: "Guardá el enlace o el modelo exacto, la talla o el color y la cantidad. Si estás comparando alternativas, anotá qué detalles son indispensables para vos.",
  },
] as const;
