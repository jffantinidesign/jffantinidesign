import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { JsonLd, localBusinessData } from "@/components/JsonLd";

/* ⚠️ ZONA DE BRANDING — pareja tipográfica PLACEHOLDER (self-hosted por next/font,
   sin request a Google en runtime). Reemplazar por las tipografías definitivas
   cuando llegue el branding; las variables CSS que exponen no cambian de nombre. */
const fontDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-display-placeholder",
  display: "swap",
});
const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body-placeholder",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Tejas cerámicas y celosías`,
    template: `%s`,
  },
  description:
    "Fábrica de tejas coloniales cerámicas con más de 60 años de oficio en Colonia Caroya, Córdoba. Fabricación propia. Tejas y la nueva línea de celosías.",
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE_NAME,
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${fontDisplay.variable} ${fontBody.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={localBusinessData()} />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius)] focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
