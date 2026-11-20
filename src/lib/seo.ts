import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Metadata completa de una página: título, descripción, canonical y las
 * etiquetas para compartir (Open Graph + Twitter). Next mezcla la metadata de
 * forma *superficial*: si una página define `openGraph`, reemplaza entero el
 * del layout. Por eso cada página arma el suyo acá, con su URL y su imagen.
 *
 * - `title`: sin la marca; el layout le agrega " | Tejas Fantini". Apuntar a
 *   ≤ 45 caracteres para que el total no pase de ~60.
 * - `description`: 120–155 caracteres, con la palabra clave y un llamado.
 * - `image`: JPG 1200×630 en /public/og (los genera el script de la 2.ª corrección).
 */
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  /** Título completo sin plantilla (solo el inicio). */
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const { title, description, path, image, imageAlt, absoluteTitle = false, type = "website" } = opts;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "es_AR",
      siteName: SITE_NAME,
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
