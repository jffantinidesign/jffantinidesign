import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Relajaciones SOLO en dev: el servidor de desarrollo de Next evalúa módulos con
// eval() (Fast Refresh) y habla con HMR por websocket. En producción la política
// queda estricta. El form se envía a /api/contacto (self); el reenvío a Apps
// Script ocurre en el servidor, así que no hace falta abrir connect-src a Google.
const devScriptSrc = isDev ? " 'unsafe-eval'" : "";
const devConnectSrc = isDev ? " ws://localhost:* http://localhost:*" : "";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${devScriptSrc}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${devConnectSrc}`,
  // Embed de Google Maps en /contacto (iframe de solo lectura, sin API key).
  "frame-src https://www.google.com",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  images: {
    // AVIF primero (mejor calidad por byte), WebP como respaldo.
    formats: ["image/avif", "image/webp"],
    // 75 = default (logos, miniaturas); 90 = fotos y renders (IMG_QUALITY).
    qualities: [75, 90],
    // Las variantes optimizadas se cachean 31 días: AVIF es lento de generar.
    minimumCacheTTL: 2678400,
  },
  // Modelos de celosía renombrados (catálogo 2026). Redirección permanente
  // para no romper links ya compartidos del sitio publicado.
  async redirects() {
    return [
      { source: "/productos/celosias/triangulo", destination: "/productos/celosias/prisma", permanent: true },
      { source: "/productos/celosias/cobogo", destination: "/productos/celosias/art-deco", permanent: true },
      { source: "/productos/celosias/2s", destination: "/productos/celosias/trama", permanent: true },
      // Páginas del WordPress anterior (tejasfantini.com.ar). Vercel redirige
      // el dominio viejo conservando la ruta, así que llegan acá.
      { source: "/historia", destination: "/nosotros", permanent: true },
      { source: "/solicitar-presupuesto", destination: "/contacto", permanent: true },
      { source: "/teja-colonial-ceramica", destination: "/productos/tejas/colonial", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
