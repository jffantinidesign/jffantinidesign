import { HoverRevealLink } from "@/components/HoverRevealLink";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import type { Ratio, TileItem } from "@/lib/content";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Reveal } from "@/components/Reveal";
import { TouchRevealTile } from "@/components/TouchRevealTile";

interface CollectionGridProps {
  items: TileItem[];
  ratio?: Ratio;
  /** Columnas en desktop (2, 3, 4 o 5). */
  columns?: 2 | 3 | 4 | 5;
  /**
   * Cómo encaja la imagen del tile:
   * - "cover" (por defecto): foto que llena el marco (usos, colecciones).
   * - "contain": ilustración/ícono embebido sin recuadro (modelos de celosía).
   */
  fit?: "cover" | "contain";
  /** Tono de los textos según el fondo de la sección. */
  tone?: "light" | "dark";
}

const colClass: Record<2 | 3 | 4 | 5, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5",
};

const ratioClass: Record<Ratio, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
  "3/1": "aspect-[3/1]",
};

/**
 * Grilla de tiles imagen + nombre (+ descripción). Reutilizable para
 * Colecciones/tipos de teja/modelos de celosía/usos (ref. tuttocotte).
 * Si el `TileItem` trae `img` se muestra la imagen; si no, cae al placeholder.
 */
export function CollectionGrid({ items, ratio = "4/3", columns = 3, fit = "cover", tone = "light" }: CollectionGridProps) {
  const dark = tone === "dark";
  const perColSizes =
    columns >= 5
      ? "(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
      : columns === 4
        ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        : "(min-width: 640px) 50vw, 100vw";

  return (
    // Mobile: 2 columnas siempre visibles; si la cantidad es impar, el último
    // tile va centrado (ej. 5 modelos → 2 / 2 / 1). Desde lg: columnas completas.
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-6 ${colClass[columns]}`}>
      {items.map((item, i) => {
        const media = !item.img ? (
          <ImagePlaceholder ratio={ratio} label={item.imgLabel} />
        ) : fit === "contain" ? (
          // Ilustración/ícono de marca (SVG) embebido sin recuadro: la pieza
          // "flota" sobre el fondo de la sección. Se sirve como <img> para
          // evitar la config dangerouslyAllowSVG de next/image (asset local).
          // Si además hay una foto real de producto (`imgReposo` guarda el
          // ícono de reposo y `img` la foto), al pasar el cursor el ícono se
          // desvanece y aparece la foto — mismo módulo, sin recuadro.
          <div className={`relative ${ratioClass[ratio]} w-full`}>
            {item.imgReposo && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={item.imgReposo}
                alt=""
                aria-hidden={true}
                className="absolute inset-0 h-full w-full object-contain p-3 opacity-100 transition-opacity duration-500 group-hover:opacity-0 group-[&.is-touched]:opacity-0"
                loading="lazy"
              />
            )}
            <Image
              src={item.img}
              quality={IMG_QUALITY}
              alt={item.imgLabel}
              fill
              sizes={perColSizes}
              className={`object-contain p-3 transition-opacity duration-500 ${
                item.imgReposo
                  ? "opacity-0 group-hover:opacity-100 group-[&.is-touched]:opacity-100"
                  : "opacity-100"
              }`}
            />
          </div>
        ) : (
          <div className={`relative ${ratioClass[ratio]} w-full overflow-hidden rounded-[var(--radius)] border border-border`}>
            <Image
              src={item.img}
              quality={IMG_QUALITY}
              alt={item.imgLabel}
              fill
              sizes={perColSizes}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        );

        const inner = (
          <>
            {media}
            <h3 className={`mt-4 text-h3 ${dark ? "text-bg" : "text-text"}`}>{item.nombre}</h3>
            {item.descripcion && (
              <p className={`mt-1 text-xs leading-relaxed sm:text-sm ${dark ? "text-bg/70" : "text-text-muted"}`}>
                {item.descripcion}
              </p>
            )}
          </>
        );
        return (
          <li
            key={item.nombre}
            className={
              items.length % 2 === 1 && i === items.length - 1
                ? "col-span-2 w-[calc(50%-0.5rem)] justify-self-center sm:w-[calc(50%-0.75rem)] lg:col-span-1 lg:w-auto lg:justify-self-stretch"
                : undefined
            }
          >
            <Reveal delay={i * 60}>
              {item.href ? (
                // En touch: el primer toque muestra la foto de la pieza (estado
                // hover) y el segundo navega; en desktop, un click navega.
                <HoverRevealLink
                  href={item.href}
                  className="group block rounded-[var(--radius)] transition-transform duration-200 hover:-translate-y-1"
                  touchedClassName="-translate-y-1"
                >
                  {inner}
                  <span
                    className={`mt-2 inline-block font-mono text-sm font-semibold ${dark ? "text-bg/80" : "text-accent"}`}
                  >
                    Ver más →
                  </span>
                </HoverRevealLink>
              ) : (
                <TouchRevealTile
                  className="group block transition-transform duration-300 hover:-translate-y-1"
                  touchedClassName="-translate-y-1"
                >
                  {inner}
                </TouchRevealTile>
              )}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
