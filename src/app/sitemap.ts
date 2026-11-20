import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { celosias, tejas } from "@/lib/content";

// Solo rutas reales (§3). No incluir rutas de plantilla ni ruido — los
// slugs son estables porque son el destino de los redirects 301 de la migración.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/productos`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/productos/celosias`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...celosias.modelos.items.map((m) => ({
      url: `${SITE_URL}${m.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/productos/tejas`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...tejas.modelos.items.map((m) => ({
      url: `${SITE_URL}${m.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/productos/manual-de-colocacion`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/nosotros`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/contacto`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];
}
