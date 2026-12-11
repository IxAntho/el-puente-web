import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Analytics } from "../components/analytics";
import { PublicOnly } from "../components/public-only";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { getAnalyticsConfig } from "../lib/analytics/config";
import { siteUrl } from "../lib/site-url";
import "./globals.css";
import "./site-header.css";

const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  weight: "200 700",
  variable: "--font-montserrat",
  display: "swap",
});

const lora = localFont({
  src: [
    { path: "./fonts/lora-latin.woff2", weight: "400 500", style: "normal" },
    { path: "./fonts/lora-italic-latin.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-lora",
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
  const analytics = getAnalyticsConfig();

  return (
    <html lang="es-GT" data-scroll-behavior="smooth" className={`${montserrat.variable} ${lora.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">Ir al contenido</a>
        <PublicOnly><SiteHeader /></PublicOnly>
        {children}
        <PublicOnly>
          <SiteFooter />
          {analytics && <Analytics config={analytics} />}
        </PublicOnly>
      </body>
    </html>
  );
}
