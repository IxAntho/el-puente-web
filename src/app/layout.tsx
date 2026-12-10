import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { siteUrl } from "../lib/site-url";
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
  metadataBase: siteUrl,
  title: {
    default: "El Puente | Compras de Estados Unidos a Guatemala",
    template: "%s | El Puente",
  },
  robots: siteUrl ? undefined : { index: false, follow: false },
  icons: { icon: "/images/homepage/el-puente-mark.webp" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-GT" data-scroll-behavior="smooth" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">Ir al contenido</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
