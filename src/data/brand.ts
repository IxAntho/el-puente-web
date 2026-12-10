export const whatsAppHref = "https://api.whatsapp.com/message/33JQMVWFQLIGH1?app_absent=0&autoload=1";

export const socialChannels = [
  {
    id: "instagram",
    name: "Instagram",
    purpose: "Ideas, hallazgos y oportunidades de compra",
    href: "https://www.instagram.com/el_puentegt/",
  },
  {
    id: "facebook",
    name: "Facebook",
    purpose: "Novedades de El Puente",
    href: "https://www.facebook.com/profile.php?id=61583458293332",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    purpose: "Consultas directas y cotizaciones",
    href: whatsAppHref,
  },
] as const;

const guatemalaYear = new Intl.DateTimeFormat("es-GT", { timeZone: "America/Guatemala", year: "numeric" });

export function getCopyrightYear() {
  return guatemalaYear.format(new Date());
}
