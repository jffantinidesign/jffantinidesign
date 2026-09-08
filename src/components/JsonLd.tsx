import { SITE_URL, SITE_NAME, LEGAL_NAME, CONTACT, RATING } from "@/lib/site";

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

/** LocalBusiness para el layout (SEO §6). aggregateRating solo si es verificable. */
export function localBusinessData(): Record<string, unknown> {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    email: CONTACT.email,
    telephone: CONTACT.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.streetAddress,
      postalCode: CONTACT.postalCode,
      addressLocality: CONTACT.addressLocality,
      addressRegion: CONTACT.addressRegion,
      addressCountry: CONTACT.addressCountry,
    },
    sameAs: [CONTACT.instagram, CONTACT.instagramLadrillos],
    // [PENDIENTE: geo (lat/long) y openingHours reales].
  };

  if (RATING.verificable) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: RATING.value,
      reviewCount: RATING.count,
    };
  }

  return data;
}

/** Product para las páginas de producto. */
export function productData(opts: {
  name: string;
  description: string;
  url: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    brand: { "@type": "Brand", name: SITE_NAME },
    manufacturer: { "@type": "Organization", name: LEGAL_NAME },
    // Sin `offers` con precio: no manejamos e-commerce (se cotiza a pedido).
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
