"use client";

import { useState } from "react";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import { useSwipe } from "@/lib/useSwipe";

export interface GalleryImage {
  src: string;
  alt: string;
}

interface ProductGalleryProps {
  images: GalleryImage[];
  /** Estilo de borde para heroes sobre fondo oscuro (ref. Celosías). */
  dark?: boolean;
  className?: string;
}

/**
 * Imagen principal de producto + selector de miniaturas. Al cambiar de imagen,
 * el carril se desliza horizontalmente (efecto slide) en vez de un corte seco.
 */
export function ProductGallery({ images, dark = false, className = "" }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const safeActive = Math.min(active, images.length - 1);
  // Deslizar con el dedo sobre la imagen principal (con vuelta al otro extremo).
  const swipe = useSwipe(
    () => setActive((a) => (a - 1 + images.length) % images.length),
    () => setActive((a) => (a + 1) % images.length),
  );

  const frameCls = dark ? "border-bg/20 bg-bg/5" : "border-border bg-surface";
  const thumbInactiveCls = dark
    ? "border-bg/20 hover:border-surface"
    : "border-border hover:border-accent/50";

  return (
    <div className={className}>
      <div
        className={`relative aspect-[4/3] touch-pan-y overflow-hidden rounded-[var(--radius)] border ${frameCls}`}
        {...(images.length > 1 ? swipe : {})}
      >
        {/* Carril deslizante: todas las imágenes en fila, se traslada al índice activo. */}
        <div
          className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${safeActive * 100}%)` }}
        >
          {images.map((img, i) => (
            <div key={img.src} className="relative h-full w-full shrink-0">
              <Image
                src={img.src}
                quality={IMG_QUALITY}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </div>

      {images.length > 1 && (
        <div
          className="mt-4 grid gap-3"
          style={{ gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))` }}
          role="tablist"
          aria-label="Seleccionar imagen del producto"
        >
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === safeActive}
              aria-label={img.alt}
              onClick={() => setActive(i)}
              className={`relative aspect-square w-full overflow-hidden rounded-[var(--radius)] border-2 transition-colors ${
                i === safeActive ? "border-accent" : thumbInactiveCls
              }`}
            >
              <Image src={img.src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
