import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteHeader } from "../components/site-header";
import { navigation } from "../data/home";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  weight: "400 700",
  variable: "--font-montserrat",
  display: "swap",
});

const cormorant = localFont({
  src: "./fonts/cormorant-garamond-semibold-italic-latin.woff2",
  weight: "600",
  style: "italic",
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: {
    default: "El Puente | Compras de Estados Unidos a Guatemala",
    template: "%s | El Puente",
  },
  description: "Descubrí qué comprar en Estados Unidos, compará tus opciones y pedí ayuda para cotizar e importar tu compra a Guatemala.",
  icons: { icon: "/images/homepage/el-puente-mark.webp" },
  openGraph: {
    title: "El Puente | Compras de Estados Unidos a Guatemala",
    description: "Descubrí qué conviene comprar y solicitá una cotización para traerlo a Guatemala.",
    locale: "es_GT",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-GT" data-scroll-behavior="smooth" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">Ir al contenido</a>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="container-wide footer-row">
            <div className="footer-brand">
              <Link className="brand" href="/" aria-label="El Puente, inicio">
                <Image src="/images/homepage/el-puente-mark.webp" alt="" width={48} height={48} />
                <span>El Puente</span>
              </Link>
              <p>Compras asistidas desde Guatemala.</p>
            </div>
            <nav className="footer-nav" aria-label="Enlaces de pie de página">
              <div>
                <p>Encontrá qué comprar</p>
                {navigation.filter(({ group }) => group === "market").map(({ label, id }) => (
                  <Link href={`/#${id}`} key={id}><span className="bridge-label">{label}</span></Link>
                ))}
              </div>
              <div>
                <p>Comprá con El Puente</p>
                {navigation.filter(({ group }) => group === "service").map(({ label, id }) => (
                  <Link href={`/#${id}`} key={id}><span className="bridge-label">{label}</span></Link>
                ))}
                <Link href="/request-product"><span className="bridge-label">Solicitá un producto</span></Link>
              </div>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
