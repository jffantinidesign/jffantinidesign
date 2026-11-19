"use client";

import { useState } from "react";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import type { ImageItem } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { Lightbox } from "@/components/Lightbox";

interface RenderGalleryProps {
  images: ImageItem[];
}

/**
 * Galería de renders grandes a sangre (páginas de producto).
 * - Mobile: renders apilados a todo el ancho de la pantalla, en 16:9 completo
 *   (sin recorte), con el scroll normal de la página.
 * - Desde sm: el primero a todo el ancho y el resto en 2 columnas.
 * Tocar / clickear cualquier render abre el visor a pantalla completa
 * (Lightbox): deslizar entre renders, girar el celular para verlos en
 * horizontal, cerrar con ✕, Esc, atrás o deslizando hacia abajo.
 */
export function RenderGallery({ images }: RenderGalleryProps) {
  const [abierto, setAbierto] = useState<number | null>(null);
  if (images.length === 0) return null;
  const rest = images.length - 1;

  return (
    <>
      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {images.map((img, i) => {
          // Desde sm: el primero a todo el ancho; si al resto le queda uno suelto, también.
          const full = i === 0 || (rest % 2 === 1 && i === images.length - 1);
          return (
            <Reveal
              key={img.src}
              delay={i === 0 ? 0 : ((i - 1) % 2) * 80}
              className={`relative aspect-video ${full ? "sm:col-span-2" : ""}`}
            >
              <button
                type="button"
                onClick={() => setAbierto(i)}
                aria-label={`Ver en pantalla completa: ${img.alt}`}
                className="group absolute inset-0 block cursor-zoom-in overflow-hidden"
              >
                <Image
                  src={img.src}
                  quality={IMG_QUALITY}
                  alt={img.alt}
                  fill
                  sizes={full ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Indicador discreto de "ampliar" */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-bg backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      {abierto !== null && (
        <Lightbox images={images} inicial={abierto} onClose={() => setAbierto(null)} />
      )}
    </>
  );
}
