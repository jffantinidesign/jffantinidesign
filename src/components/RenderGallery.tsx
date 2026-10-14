import Image from "next/image";
import type { ImageItem } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

interface RenderGalleryProps {
  images: ImageItem[];
}

/**
 * Galería de renders grandes a sangre (páginas de producto).
 * - Mobile: fila que se desliza con el dedo hacia ambos lados (scroll-snap
 *   nativo), cada render en 16:9 completo y asomando el siguiente para
 *   indicar que hay más.
 * - Desde sm: el primer render ocupa todo el ancho y el resto se reparte en
 *   2 columnas.
 * Sin JS — la imagen es la protagonista, sin texto encima (regla 80/20).
 */
export function RenderGallery({ images }: RenderGalleryProps) {
  if (images.length === 0) return null;
  const rest = images.length - 1;

  return (
    <div className="scrollbar-none flex snap-x snap-mandatory gap-1 overflow-x-auto overscroll-x-contain sm:grid sm:grid-cols-2 sm:overflow-visible">
      {images.map((img, i) => {
        // Desde sm: el primero a todo el ancho; si al resto le queda uno suelto, también.
        const full = i === 0 || (rest % 2 === 1 && i === images.length - 1);
        return (
          <Reveal
            key={img.src}
            delay={i === 0 ? 0 : ((i - 1) % 2) * 80}
            className={`relative aspect-video w-[88%] shrink-0 snap-center sm:w-auto ${full ? "sm:col-span-2" : ""}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={full ? "(min-width: 640px) 100vw, 88vw" : "(min-width: 640px) 50vw, 88vw"}
              className="object-cover"
            />
          </Reveal>
        );
      })}
    </div>
  );
}
