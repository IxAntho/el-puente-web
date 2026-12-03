export const navigation = [
  { label: "Explorá", id: "explorar" },
  { label: "Oportunidades", id: "oportunidades" },
  { label: "Calendario", id: "calendario" },
  { label: "Cómo funciona", id: "como-funciona" },
  { label: "Guías", id: "guias" },
  { label: "Envíos", id: "envios" },
  { label: "Sobre El Puente", id: "nosotros" },
] as const;

export const categories = [
  {
    name: "Ropa y calzado",
    image: "shoes",
    description: "Compará modelos y revisá la guía de tallas de cada marca antes de elegir.",
  },
  {
    name: "Belleza y cuidado personal",
    image: "beauty",
    description: "Fijate en el tono, la presentación y el tamaño. Consultanos si se puede importar.",
  },
  {
    name: "Accesorios de uso diario",
    image: "everyday",
    description: "Desde termos hasta bolsos. Revisá la capacidad, el peso y las medidas.",
  },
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
