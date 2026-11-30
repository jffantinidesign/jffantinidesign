/**
 * Configuración central del sitio: dominio, marca, datos de contacto y negocio.
 * Muchos valores están marcados [PENDIENTE] hasta confirmar con el cliente.
 * Nada sensible acá (esto se envía al cliente) — los secretos van por env var.
 */

// [PENDIENTE: confirmar dominio final de la migración]. Se usa para metadata,
// canonical, sitemap y JSON-LD. Mantener los slugs de las rutas estables (son
// el destino de los redirects 301 desde el dominio viejo).
export const SITE_URL = "https://tejasfantini.com.ar";
export const SITE_NAME = "Fantini";
export const LEGAL_NAME = "Juan Fernando Fantini y Cía SRL";

// Trayectoria: dato ancla real de la marca (desde 1955, +70 años).
export const TRAYECTORIA_ANIOS = 70;

// --- Contacto (datos reales enviados por el cliente, nov. 2026) ---
export const CONTACT = {
  // WhatsApp: formato internacional sin signos para wa.me.
  whatsappNumber: "5493525455646",
  whatsappDisplay: "+54 9 3525 45-5646",
  /** Mismo número en E.164, para tel: y JSON-LD (no hay línea fija). */
  telephone: "+5493525455646",
  email: "ventas@jffantini.com.ar",
  // Dirección real de la fábrica, confirmada por el cliente.
  address: "Calle 39 N° 1500, 5223 Colonia Caroya, Córdoba, Argentina",
  streetAddress: "Calle 39 N° 1500",
  postalCode: "5223",
  addressLocality: "Colonia Caroya",
  addressRegion: "Córdoba",
  addressCountry: "AR",
  // Link de Google Maps para "Ver en el mapa" / embed de la sección de contacto.
  mapsQuery: "C. 39 1500, X5223 Colonia Caroya, Córdoba, Argentina",
  mapsShareUrl: "https://share.google/6OmtpQf3m2teaEpGe",
  // [PENDIENTE: horarios reales de atención]
  horarios: "Lunes a viernes de 8 a 17 h — [PENDIENTE: confirmar]",
  // Redes reales de la marca.
  instagram: "https://instagram.com/tejasfantini",
  instagramHandle: "@tejasfantini",
  instagramLadrillos: "https://instagram.com/fantiniladrillosceramicos",
  facebook: "https://www.facebook.com/p/Fantini-Tejas-Coloniales-61555711080661/",
} as const;

export const WHATSAPP_LINK = `https://wa.me/${CONTACT.whatsappNumber}`;

/** Mensaje pre-cargado para los CTA de WhatsApp. */
export function whatsappLink(mensaje?: string): string {
  return mensaje ? `${WHATSAPP_LINK}?text=${encodeURIComponent(mensaje)}` : WHATSAPP_LINK;
}

// Reputación: 4,6★ con 60+ opiniones en Google. Solo se expone como
// aggregateRating en JSON-LD si el dato es verificable (ver StructuredData).
export const RATING = {
  value: 4.6,
  count: 60, // [PENDIENTE: confirmar recuento exacto de reseñas]
  // Google no admite marcar como datos estructurados reseñas de terceros
  // (Google Maps) en la ficha de la propia empresa: queda solo como texto visible.
  verificable: false,
} as const;

/** Navegación principal (header + footer). */
export const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  {
    href: "/productos",
    label: "Productos",
    // Los modelos se listan a mano (no se importan de content.ts para evitar un
    // import circular); mantener en sync con celosias.modelos.items y tejas.modelos.items.
    // `thumb`: miniatura del modelo en el desplegable (foto de producto sobre negro);
    // `thumbZoom`: la foto de la teja tiene mucho margen, se amplía para que se lea.
    children: [
      { href: "/productos/celosias", label: "Celosías" },
      { href: "/productos/celosias/quadrado", label: "Quadrado", sub: true, thumb: "/images/celosias/fantini-celosia-quadrado.webp" },
      { href: "/productos/celosias/art-deco", label: "Art Deco", sub: true, thumb: "/images/celosias/fantini-celosia-art-deco.webp" },
      { href: "/productos/celosias/prisma", label: "Prisma", sub: true, thumb: "/images/celosias/fantini-celosia-prisma.webp" },
      { href: "/productos/celosias/trama", label: "Trama", sub: true, thumb: "/images/celosias/fantini-celosia-trama.webp" },
      { href: "/productos/celosias/lua", label: "Lua", sub: true, thumb: "/images/celosias/fantini-celosia-lua.webp" },
      { href: "/productos/tejas", label: "Tejas" },
      { href: "/productos/tejas/colonial", label: "Colonial", sub: true, thumb: "/images/tejas/colonial-pieza.webp", thumbZoom: true },
      { href: "/productos/tejas/caribe", label: "Caribe", sub: true, thumb: "/images/tejas/caribe-pieza.webp", thumbZoom: true },
      { href: "/productos/manual-de-colocacion", label: "Manual de colocación" },
    ],
  },
  { href: "/contacto", label: "Contacto" },
] as const;
