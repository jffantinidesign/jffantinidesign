import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { DEVELOPER, SITE_NAME, SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PedidoDrawer } from "@/components/pedido/PedidoDrawer";
import { JsonLd, localBusinessData } from "@/components/JsonLd";

/* ⚠️ ZONA DE BRANDING — tipografías autohospedadas con next/font/local (sin
   request a Google en runtime). PP Fraktion Mono = kickers/nav/CTA (mayúscula),
   PP Telegraf = cuerpo de texto.
   Títulos: el manual pide Degular, pero DegularDemo-*.otf (lo único que
   tenemos, versión trial) no trae tildes/ñ — ver PENDIENTE-TIPOGRAFIA.md.
   Mientras se resuelve la licencia, usamos General Sans (Fontshare, licencia
   libre para uso comercial) como reemplazo temporal con acentos completos. */
const fontHeading = localFont({
  src: [
    { path: "./fonts/GeneralSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});
const fontFraktion = localFont({
  src: "./fonts/PPFraktionMono-Regular.ttf",
  variable: "--font-fraktion",
  display: "swap",
});
const fontTelegraf = localFont({
  src: "./fonts/PPTelegraf-Regular.otf",
  variable: "--font-telegraf",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Cada página pasa su título sin marca; la plantilla la agrega (ver lib/seo.ts).
  title: {
    default: `${SITE_NAME} — Tejas y celosías cerámicas en Córdoba`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Fábrica familiar de tejas y celosías cerámicas en Colonia Caroya, Córdoba, desde 1955. Tejas Colonial y Caribe y cinco modelos de celosía.",
  applicationName: SITE_NAME,
  // Autor/creador = desarrollador del sitio (genera <link rel="author">); editor = el cliente.
  authors: [{ name: DEVELOPER.name, url: DEVELOPER.url }],
  creator: DEVELOPER.name,
  publisher: SITE_NAME,
  category: "construcción",
  // Respaldo para páginas sin metadata propia (ej. 404): cada página define la suya.
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE_NAME,
    url: SITE_URL,
    images: [{ url: "/og/inicio.jpg", width: 1200, height: 630, alt: "Celosía cerámica Quadrado de Fantini en un baño frente a un patio" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/inicio.jpg"] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Evita que iOS convierta números (medidas, años) en links de llamada.
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${fontHeading.variable} ${fontFraktion.variable} ${fontTelegraf.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={localBusinessData()} />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius)] focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <PedidoDrawer />
      </body>
    </html>
  );
}
