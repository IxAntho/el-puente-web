import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteHeader } from "../components/site-header";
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
            <div><Link className="brand" href="/">El Puente</Link><p>Compras asistidas desde Guatemala.</p></div>
            <nav aria-label="Enlaces de pie de página">
              <Link href="/#explorar">Explorá</Link>
              <Link href="/#como-funciona">Cómo funciona</Link>
              <Link href="/#guias">Guías</Link>
              <Link href="/request-product">Solicitá un producto</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
