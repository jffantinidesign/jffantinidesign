"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import type { ImageItem } from "@/lib/content";
import { useSwipe } from "@/lib/useSwipe";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

interface HeroSlideshowProps {
  images: ImageItem[];
  /** Contenido superpuesto (título, sello, CTA). */
  children?: ReactNode;
  /** Milisegundos entre imágenes. */
  interval?: number;
}

/**
 * Hero a pantalla completa con imágenes que rotan por fundido. Pausa con el
 * cursor encima o con foco adentro; sin autoplay si el usuario pidió
 * `prefers-reduced-motion` (queda la primera, navegable con los indicadores).
 */
export function HeroSlideshow({ images, children, interval = 6000 }: HeroSlideshowProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);

  useEffect(() => {
    if (paused || reducedMotion || images.length < 2) return;
    const id = window.setTimeout(() => setCurrent((c) => (c + 1) % images.length), interval);
    return () => window.clearTimeout(id);
  }, [current, paused, reducedMotion, images.length, interval]);

  // Deslizar con el dedo hacia ambos lados (el autoplay se reinicia al cambiar).
  const swipe = useSwipe(
    () => setCurrent((c) => (c - 1 + images.length) % images.length),
    () => setCurrent((c) => (c + 1) % images.length),
  );

  return (
    <div
      className="relative isolate flex min-h-[calc(100svh-4rem)] touch-pan-y items-end overflow-hidden bg-dark sm:min-h-[calc(100svh-4.5rem)]"
      aria-roledescription="carrusel"
      {...(images.length > 1 ? swipe : {})}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <Image
          key={img.src}
          src={img.src}
          quality={IMG_QUALITY}
          alt={img.alt}
          fill
          priority={i === 0}
          sizes="100vw"
          aria-hidden={i !== current}
          style={{ "--pos-m": img.posMobile ?? "50% 50%" } as CSSProperties}
          className={`-z-20 object-cover object-[var(--pos-m)] transition-opacity duration-[1400ms] ease-in-out sm:object-center ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/10 to-black/25"
      />

      {children}

      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Ver imagen ${i + 1} de ${images.length}`}
              aria-current={i === current}
              onClick={() => setCurrent(i)}
              className="flex h-6 items-center"
            >
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  i === current ? "w-10 bg-bg" : "w-5 bg-bg/40 hover:bg-bg/70"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
