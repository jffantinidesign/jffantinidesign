"use client";

import { useState } from "react";
import Image from "next/image";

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

/** Imagen principal de producto + selector de miniaturas debajo (ref. clayimports). */
export function ProductGallery({ images, dark = false, className = "" }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  const frameCls = dark ? "border-white/20 bg-white/5" : "border-border bg-surface";
  const thumbInactiveCls = dark
    ? "border-white/20 hover:border-accent"
    : "border-border hover:border-accent/50";

  return (
    <div className={className}>
      <div className={`relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] border ${frameCls}`}>
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3" role="tablist" aria-label="Seleccionar imagen del producto">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={img.alt}
              onClick={() => setActive(i)}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-[var(--radius)] border-2 transition-colors sm:h-20 sm:w-20 ${
                i === active ? "border-accent" : thumbInactiveCls
              }`}
            >
              <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
