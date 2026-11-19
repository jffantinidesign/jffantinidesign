"use client";

import { useState } from "react";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import { useSwipe } from "@/lib/useSwipe";

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface UsoCategoria {
  nombre: string;
  descripcion?: string;
  imagenes: GalleryImage[];
}

interface UsosGalleryProps {
  categorias: UsoCategoria[];
}

/**
 * Selector de categoría de uso (interior/exterior/fachada) + galería grande
 * con miniaturas debajo. Cambiar de categoría reinicia la foto activa.
 */
export function UsosGallery({ categorias }: UsosGalleryProps) {
  const [activeCat, setActiveCat] = useState(0);
  const [activeImg, setActiveImg] = useState(0);
  const categoria = categorias[activeCat];
  const total = categoria.imagenes.length;
  const current = categoria.imagenes[Math.min(activeImg, total - 1)];
  // Deslizar con el dedo sobre la foto grande (con vuelta al otro extremo).
  const swipe = useSwipe(
    () => setActiveImg((a) => (a - 1 + total) % total),
    () => setActiveImg((a) => (a + 1) % total),
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Categoría de uso">
        {categorias.map((cat, i) => (
          <button
            key={cat.nombre}
            type="button"
            role="tab"
            aria-selected={i === activeCat}
            onClick={() => {
              setActiveCat(i);
              setActiveImg(0);
            }}
            className={`rounded-[var(--radius)] border px-5 py-2.5 font-mono text-sm font-semibold uppercase tracking-wide transition-colors ${
              i === activeCat
                ? "border-accent bg-accent text-bg"
                : "border-border text-text hover:bg-surface"
            }`}
          >
            {cat.nombre}
          </button>
        ))}
      </div>

      {categoria.descripcion && (
        <p key={activeCat} className="gallery-fade-text mt-5 max-w-2xl text-text-muted">
          {categoria.descripcion}
        </p>
      )}

      <div
        key={`${activeCat}-${current.src}`}
        className="gallery-fade relative mt-6 aspect-[16/9] w-full touch-pan-y overflow-hidden rounded-[var(--radius)] border border-border bg-surface"
        {...(total > 1 ? swipe : {})}
      >
        <Image
          src={current.src}
          quality={IMG_QUALITY}
          alt={current.alt}
          fill
          sizes="(min-width: 1024px) 900px, 100vw"
          className="object-cover"
          priority={activeImg === 0}
        />
      </div>

      {categoria.imagenes.length > 1 && (
        // Mobile: una sola fila deslizable; desde sm: miniaturas en filas.
        <div
          className="scrollbar-none -mx-5 mt-4 flex gap-3 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="tablist"
          aria-label="Seleccionar foto"
        >
          {categoria.imagenes.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              type="button"
              role="tab"
              aria-selected={i === activeImg}
              aria-label={img.alt}
              onClick={() => setActiveImg(i)}
              className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-[var(--radius)] border-2 transition-colors sm:h-16 sm:w-16 ${
                i === activeImg ? "border-accent" : "border-border hover:border-accent/50"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
