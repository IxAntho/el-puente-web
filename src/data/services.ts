export const serviceIds = ["clientes", "casillero", "negocios"] as const;
export type ServiceId = (typeof serviceIds)[number];

export type ServiceInquiry = {
  heading: string;
  lead: string;
  fieldLabel: string;
  draftIntro: string;
};

type Service = {
  id: ServiceId;
  label: string;
  name: string;
  headline: string;
  emphasis: string;
  description: string;
  steps: readonly string[];
  primary: string;
  secondary: string;
  image: { src: string; alt: string; width: number; height: number; sizes: string };
  inquiry?: ServiceInquiry;
};

export const services: readonly Service[] = [
  {
    id: "clientes",
    label: "Clientes",
    name: "Compramos por vos",
    headline: "Eso que querés,",
    emphasis: "nosotros te lo traemos.",
    description: "Ese bolso que va con vos, un regalo o algo para tu próximo pasatiempo. Elegí lo que te gusta en tus tiendas favoritas de Estados Unidos. Nosotros nos encargamos de comprarlo y traerlo a Guatemala cuando confirmés la cotización.",
    steps: [
      "Encontrá lo que querés en una tienda de Estados Unidos.",
      "Compartinos el enlace o la descripción. Si tenés una foto, mandala por WhatsApp.",
      "Revisá tu cotización y confirmá si querés comprarlo.",
      "Nosotros gestionamos la compra y la importación a Guatemala.",
    ],
    primary: "Cotizá tu producto",
    secondary: "Descubrí qué comprar",
    image: {
      src: "/images/products/IMG-PVSBag.png",
      alt: "Bolso crema de una compra gestionada por El Puente",
      width: 941,
      height: 1672,
      sizes: "(min-width: 365px) 304px, calc(100vw - 4.3rem)",
    },
  },
  {
    id: "casillero",
    label: "Casillero",
    name: "Tu casillero",
    headline: "Vos comprás.",
    emphasis: "Nosotros lo traemos.",
    description: "Comprá a tu ritmo y elegí la tienda y el producto que querés. Vos hacés el pedido en Estados Unidos y nosotros nos encargamos de recibirlo, consolidarlo e importarlo a Guatemala.",
    steps: [
      "Consultá por el servicio de casillero.",
      "Recibí las instrucciones para enviar tus compras.",
      "Comprá directamente en las tiendas que elijás.",
      "Recibimos, consolidamos e importamos tus pedidos a Guatemala.",
    ],
    primary: "Consultá por tu casillero",
    secondary: "Cotizá tu envío",
    image: {
      src: "/images/products/IMG-AppleWatch.png",
      alt: "Caja de un Apple Watch sobre una mesa",
      width: 1089,
      height: 816,
      sizes: "(min-width: 1344px) 440px, (min-width: 800px) 34vw, 86vw",
    },
    inquiry: {
      heading: "Cotizá tu envío",
      lead: "Contanos qué querés enviar desde Estados Unidos. Si ya sabés cuántos paquetes son o tenés sus medidas, incluí esos datos en tu consulta.",
      fieldLabel: "¿Qué querés enviar?",
      draftIntro: "Hola, El Puente. Quiero cotizar un envío a Guatemala con el servicio de casillero.",
    },
  },
  {
    id: "negocios",
    label: "Negocios",
    name: "El Puente para Negocios",
    headline: "Nuevas posibilidades",
    emphasis: "para tu negocio.",
    description: "Imaginá qué podrías sumar a tu oferta o qué insumos te ayudarían a crecer. Exploramos nuevas opciones de abastecimiento en Estados Unidos y te ayudamos a comprar e importar según lo que tu negocio necesite.",
    steps: [
      "Contanos qué productos o insumos necesitás.",
      "Exploremos las opciones de compra o importación.",
      "Revisá una propuesta pensada para tu negocio.",
      "Si te conviene, coordinemos la operación.",
    ],
    primary: "Hablemos de tu negocio",
    secondary: "Solicitá una cotización comercial",
    image: {
      src: "/images/products/IMG-BeautyProducts.png",
      alt: "Productos variados de belleza y cuidado personal sobre una mesa",
      width: 1672,
      height: 941,
      sizes: "(min-width: 1344px) 725px, (min-width: 800px) 55vw, 94vw",
    },
    inquiry: {
      heading: "Solicitá una cotización comercial",
      lead: "Contanos qué necesita tu negocio. Podés incluir los productos, las cantidades aproximadas y si buscás una compra puntual o recurrente.",
      fieldLabel: "¿Qué necesita tu negocio?",
      draftIntro: "Hola, El Puente. Quiero consultar por una cotización comercial de compra o importación para mi negocio.",
    },
  },
];
