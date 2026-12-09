import { SITE_URL, SITE_NAME, LEGAL_NAME, CONTACT, RATING, DEVELOPER } from "@/lib/site";

/** Identificadores estables para enlazar los nodos JSON-LD entre sí. */
const ORG_ID = `${SITE_URL}/#empresa`;
const WEBSITE_ID = `${SITE_URL}/#sitio`;

/** Convierte una ruta local (/images/…) en URL absoluta. */
const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

/** Inserta un bloque JSON-LD. El objeto ya viene armado por los helpers de abajo. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify neutraliza el contenido; los datos son estáticos/controlados.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Empresa (LocalBusiness) + sitio (WebSite) para el layout, en un solo @graph.
 * Los productos y páginas apuntan a la empresa por su @id.
 */
export function localBusinessData(): Record<string, unknown> {
  const empresa: Record<string, unknown> = {
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["Fantini Materia y Diseño", "Tejas Fantini"],
    legalName: LEGAL_NAME,
    description:
      "Fábrica familiar de tejas cerámicas, ladrillos y celosías cerámicas en Colonia Caroya, Córdoba, desde 1955.",
    url: SITE_URL,
    logo: abs("/brand/logo/Fantini-Isotipo-negro.svg"),
    image: abs("/og/inicio.jpg"),
    email: CONTACT.email,
    telephone: CONTACT.telephone,
    foundingDate: "1955",
    founder: { "@type": "Person", name: "Juan Fernando Fantini" },
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.streetAddress,
      postalCode: CONTACT.postalCode,
      addressLocality: CONTACT.addressLocality,
      addressRegion: CONTACT.addressRegion,
      addressCountry: CONTACT.addressCountry,
    },
    hasMap: CONTACT.mapsShareUrl,
    areaServed: { "@type": "Country", name: "Argentina" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: CONTACT.telephone,
      email: CONTACT.email,
      areaServed: "AR",
      availableLanguage: "es",
    },
    knowsAbout: ["Tejas cerámicas", "Celosías cerámicas", "Ladrillos cerámicos"],
    sameAs: [CONTACT.instagram, CONTACT.facebook, CONTACT.instagramLadrillos],
    // [PENDIENTE: geo (lat/long) y openingHours cuando se confirmen los horarios].
  };

  if (RATING.verificable) {
    empresa.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: RATING.value,
      reviewCount: RATING.count,
    };
  }

  const sitio = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "es-AR",
    publisher: { "@id": ORG_ID },
    creator: { "@type": "Organization", name: DEVELOPER.name, url: DEVELOPER.url },
  };

  return { "@context": "https://schema.org", "@graph": [empresa, sitio] };
}

/** Product para las páginas de producto (sin precio: se cotiza a pedido). */
export function productData(opts: {
  name: string;
  description: string;
  url: string;
  /** Rutas locales o URLs de imágenes del producto. */
  images?: string[];
  category?: string;
  color?: string;
  sku?: string;
}): Record<string, unknown> {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    brand: { "@type": "Brand", name: SITE_NAME },
    manufacturer: { "@id": ORG_ID },
    material: "Cerámica (tierra cocida)",
  };
  if (opts.images?.length) data.image = opts.images.map(abs);
  if (opts.category) data.category = opts.category;
  if (opts.color) data.color = opts.color;
  if (opts.sku) data.sku = opts.sku;
  return data;
}

/** Lista de productos de una categoría (páginas de Celosías y Tejas). */
export function itemListData(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: `${SITE_URL}${it.path}`,
    })),
  };
}

/** Página institucional (AboutPage, ContactPage…) enlazada a la empresa. */
export function webPageData(opts: {
  type: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": opts.type,
    name: opts.name,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    inLanguage: "es-AR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}

/** BreadcrumbList para subpáginas. `trail` = [{ name, path }] desde el home. */
export function breadcrumbData(trail: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}
