export const referralRewards = { firstPurchase: "Q20", credit: "Q15" } as const;

type PolicyCategory = {
  id: string;
  title: string;
  topics: readonly { title: string; paragraphs: readonly string[] }[];
};

export const policyCategories: readonly PolicyCategory[] = [
  {
    id: "compras-y-disponibilidad",
    title: "Compras y disponibilidad",
    topics: [
      {
        title: "Nuestros servicios",
        paragraphs: [
          "Tenés tres maneras de conectarte con Estados Unidos. Con Clientes, nosotros compramos y traemos tus productos. Con Casillero, vos comprás y nosotros gestionamos la recepción y la importación. Con Negocios, te ofrecemos soluciones personalizadas de compra, abastecimiento e importación para tu emprendimiento o empresa.",
        ],
      },
      {
        title: "Disponibilidad de productos",
        paragraphs: [
          "Los productos que ves en la plataforma son recomendaciones y su disponibilidad puede variar. Marcamos los productos como disponibles para entrega inmediata solo cuando confirmamos que están en Guatemala y listos para entregar. Consultanos por los productos cuya disponibilidad está por confirmar.",
          "Si un producto deja de estar disponible, te ofrecemos alternativas o la devolución correspondiente. Cualquier sustitución requiere tu autorización.",
        ],
      },
      {
        title: "Autenticidad",
        paragraphs: [
          "Priorizamos establecimientos reconocidos y confiables de Estados Unidos. Te avisamos antes de comprar si el producto es usado, reacondicionado o tiene alguna condición especial. El Puente opera de forma independiente de las marcas que presenta.",
        ],
      },
    ],
  },
  {
    id: "cotizaciones-y-pagos",
    title: "Cotizaciones y pagos",
    topics: [
      {
        title: "Cotizaciones y precios",
        paragraphs: [
          "Conocé el precio y las condiciones de tu compra antes de confirmarla. Las cotizaciones tienen una vigencia de 24 horas y están sujetas a disponibilidad y promociones. Después de ese plazo, la cotización puede variar.",
          "Pedimos tu autorización antes de realizar compras adicionales o modificar las condiciones que ya confirmaste.",
        ],
      },
      {
        title: "Confirmación y pagos",
        paragraphs: [
          "Tu pedido se confirma cuando aceptás la cotización y cumplís las condiciones de pago acordadas. Revisá la talla, el color, el modelo y la cantidad antes de confirmar. Usá únicamente nuestros canales oficiales de pago.",
        ],
      },
    ],
  },
  {
    id: "importacion-y-entregas",
    title: "Importación y entregas",
    topics: [
      {
        title: "Importación y tiempos de entrega",
        paragraphs: [
          "Trabajamos por ciclos de importación, con fechas de cierre y llegada estimada. Los tiempos pueden variar por las tiendas, los transportistas, las aduanas u otras circunstancias externas. Si tu producto llega después del cierre de una caja, coordinamos su traslado en el siguiente ciclo disponible.",
        ],
      },
      {
        title: "Entregas en Guatemala",
        paragraphs: [
          "Te avisamos cuando tu pedido esté disponible. Te informamos de antemano las modalidades de entrega y cualquier costo adicional. Si no podés recogerlo, escribinos para coordinar una alternativa.",
        ],
      },
      {
        title: "Empaque y consolidación",
        paragraphs: [
          "Podemos reorganizar el embalaje de transporte para proteger tus productos y aprovechar el espacio. Si querés conservar un empaque original, especial o de colección, avisanos antes de confirmar el pedido.",
        ],
      },
      {
        title: "Restricciones e impuestos",
        paragraphs: [
          "Algunos productos requieren condiciones especiales de transporte o importación. Consultanos antes de comprar medicamentos, perfumes, aerosoles, baterías, alimentos o artículos frágiles.",
          "La mercancía ilegal, falsificada o prohibida queda excluida. Te informamos los costos e impuestos aplicables según las condiciones de cada operación.",
        ],
      },
    ],
  },
  {
    id: "cambios-devoluciones-y-garantias",
    title: "Cambios, devoluciones y garantías",
    topics: [
      {
        title: "Cancelaciones y modificaciones",
        paragraphs: [
          "Si necesitás cancelar o modificar un pedido, comunicate con nosotros cuanto antes. Si ya compramos el producto, evaluamos las opciones de devolución y los costos que ya se hayan generado, respetando siempre tus derechos como consumidor.",
        ],
      },
      {
        title: "Cambios, devoluciones y garantías",
        paragraphs: [
          "Las devoluciones por preferencias personales dependen de las condiciones acordadas y de las opciones de devolución disponibles. Si hay un defecto, daño o error atribuible a El Puente, gestionamos la solución correspondiente.",
          "Las garantías pueden variar según el fabricante y la tienda donde se hizo la compra, siempre con pleno respeto a tus derechos legales como consumidor.",
        ],
      },
      {
        title: "Productos dañados o extraviados",
        paragraphs: [
          "Si encontrás algún inconveniente, te recomendamos escribirnos durante las primeras 48 horas y compartir fotos cuando sea posible. Revisamos cada caso y asumimos las responsabilidades que correspondan.",
          "El aviso dentro de 48 horas es una recomendación. Podés ejercer tus derechos de reclamación conforme a los plazos legales.",
        ],
      },
    ],
  },
  {
    id: "casillero",
    title: "Casillero",
    topics: [
      {
        title: "Tus compras con casillero",
        paragraphs: [
          "Hacé tus compras siguiendo nuestras instrucciones oficiales de recepción. Conservá tus facturas y compartinos los números de seguimiento. Las tarifas se determinan según el volumen y las características del envío.",
          "Vos gestionás la compra con la tienda. El Puente responde por las obligaciones del servicio logístico que contrataste.",
        ],
      },
    ],
  },
  {
    id: "negocios",
    title: "Negocios",
    topics: [
      {
        title: "Cotizaciones para tu negocio",
        paragraphs: [
          "Gestionamos las operaciones comerciales mediante cotizaciones personalizadas. Acordamos con vos los precios, cantidades, plazos, responsabilidades y condiciones preferenciales de cada operación antes de confirmarla.",
        ],
      },
    ],
  },
  {
    id: "lealtad-y-referidos",
    title: "Lealtad y referidos",
    topics: [
      {
        title: "Programa de lealtad y referidos",
        paragraphs: [
          "Cuando el programa esté activo, compartí tu código personal con amigos y familiares. El programa es para clientes que compran al detalle. Consultanos si tu compra es elegible.",
          `Si tu referido es cliente nuevo, puede recibir ${referralRewards.firstPurchase} de descuento en su primera compra elegible. Vos podés acumular ${referralRewards.credit} de crédito por cada referido que califique para futuras compras. El crédito se activa cuando el pedido correspondiente se completa, se paga y se entrega. Podés usarlo desde la siguiente caja de compras y tiene una vigencia de 12 meses.`,
          "Los autorreferidos, las operaciones fraudulentas y las cuentas duplicadas quedan fuera del programa.",
        ],
      },
    ],
  },
  {
    id: "privacidad-seguridad-y-derechos",
    title: "Privacidad, seguridad y derechos del consumidor",
    topics: [
      {
        title: "Privacidad y seguridad",
        paragraphs: [
          "Usamos tu información personal para gestionar cotizaciones, pedidos, pagos, entregas y beneficios. No vendemos tus datos personales. Solo compartimos la información necesaria para prestar nuestros servicios o cumplir obligaciones legales.",
          "Nunca te pedimos contraseñas ni credenciales bancarias. Podés solicitar que corrijamos tus datos o dejar de recibir promociones por medio de nuestros canales oficiales.",
        ],
      },
      {
        title: "Uso responsable",
        paragraphs: [
          "Podemos rechazar nuevas operaciones relacionadas con fraude, actividades ilegales, comprobantes falsificados o abuso de promociones. Respetamos las obligaciones que ya hayamos adquirido legítimamente.",
        ],
      },
      {
        title: "Atención al cliente y derechos",
        paragraphs: [
          "Escribinos por nuestros canales oficiales si tenés dudas, inconvenientes o reclamaciones. Nuestras políticas respetan tus derechos reconocidos por la legislación guatemalteca y los mecanismos de reclamación ante la Dirección de Atención y Asistencia al Consumidor (DIACO).",
        ],
      },
      {
        title: "Actualización de políticas",
        paragraphs: [
          "Podemos actualizar estas políticas para mejorar nuestros servicios. Los cambios aplican a operaciones futuras. Respetamos las condiciones que ya acordamos con vos y la legislación vigente.",
        ],
      },
    ],
  },
];
