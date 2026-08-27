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
  // Sin embeds de terceros por ahora. Al embeber Google Maps, sumar acá:
  // "frame-src https://www.google.com"
  "frame-src 'none'",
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
