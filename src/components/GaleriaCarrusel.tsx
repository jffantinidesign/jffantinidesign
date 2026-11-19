"use client";

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { IMG_QUALITY } from "@/lib/images";
import { useSwipe } from "@/lib/useSwipe";
import { Lightbox } from "@/components/Lightbox";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

export interface FotoGaleria {
  src: string;
  alt: string;
  posMobile?: string;
  /** Modelo de celosía de la foto: el link lleva a su página con todas sus imágenes. */
  modelo: { nombre: string; href: string };
}

interface GaleriaCarruselProps {
  fotos: FotoGaleria[];
  /** Título y bajada superpuestos (abajo a la izquierda). */
  children?: ReactNode;
  interval?: number;
}

/** Mezcla Fisher–Yates (copia). */
function mezclar<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Galería virtual: todas las fotos de las celosías, una por vez a pantalla
 * completa, en orden aleatorio. Arranca sola, se pasa deslizando con el dedo
 * o con las flechas (y el teclado), y cada foto lleva a la página de su modelo.
 * Tocar la foto abre el visor a pantalla completa (Lightbox) en esa misma foto:
 * ahí se ve entera (sin el recorte vertical del celular), se desliza entre
 * todas y, girando el celular, se ve horizontal como el render original.
 *
 * Solo se montan la foto actual y sus vecinas: son ~35 renders y cargarlos
 * todos de entrada sería pesado.
 */
export function GaleriaCarrusel({
  fotos: fotosOrden,
  children,
  interval = 5000,
}: GaleriaCarruselProps) {
  // El orden aleatorio se arma después de montar: el HTML del servidor sale en
  // el orden original y así no hay diferencias de hidratación.
  const [fotos, setFotos] = useState(fotosOrden);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visorAbierto, setVisorAbierto] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );
  const total = fotos.length;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mezcla única al montar (ver arriba)
    setFotos(mezclar(fotosOrden));
  }, [fotosOrden]);

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  useEffect(() => {
    if (paused || visorAbierto || reducedMotion || total < 2) return;
    const id = window.setTimeout(
      () => setCurrent((c) => (c + 1) % total),
      interval,
    );
    return () => window.clearTimeout(id);
  }, [current, paused, visorAbierto, reducedMotion, total, interval]);

  // Al cerrar el visor, el carrusel queda en la última foto que se miró.
  const alCambiarEnVisor = useCallback((i: number) => setCurrent(i), []);
  const enlaceVisor = useCallback(
    (i: number) => {
      const f = fotos[i];
      return f
        ? { label: `Ver celosía ${f.modelo.nombre} →`, href: f.modelo.href }
        : undefined;
    },
    [fotos],
  );

  const swipe = useSwipe(prev, next);
  const foto = fotos[current];
  const cerca = (i: number) => {
    const d = Math.abs(i - current);
    return d <= 1 || d >= total - 1;
  };

  return (
    <>
      <div
        className="relative isolate flex min-h-[calc(100svh-4rem)] touch-pan-y items-end overflow-hidden bg-dark sm:min-h-[calc(100svh-4.5rem)]"
        aria-roledescription="carrusel"
        aria-label="Galería virtual de celosías"
        {...swipe}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") prev();
          if (e.key === "ArrowRight") next();
        }}
      >
        {fotos.map((f, i) =>
          cerca(i) ? (
            <Image
              key={f.src}
              src={f.src}
              quality={IMG_QUALITY}
              alt={f.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              aria-hidden={i !== current}
              style={{ "--pos-m": f.posMobile ?? "50% 50%" } as CSSProperties}
              className={`-z-20 object-cover object-[var(--pos-m)] transition-opacity duration-1000 ease-in-out sm:object-center ${
                i === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : null,
        )}
        {/* Toda la foto es un botón: abre el visor a pantalla completa. */}
        <button
          type="button"
          onClick={() => setVisorAbierto(true)}
          aria-label={
            foto
              ? `Ver en pantalla completa: ${foto.alt}`
              : "Ver en pantalla completa"
          }
          className="absolute inset-0 z-0 cursor-zoom-in"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/5 to-black/25"
        />

        {children}

        {/* Link al modelo de la foto actual. Mobile: arriba a la derecha (abajo
          está el título). Desde sm: abajo a la derecha, por encima del botón
          flotante de WhatsApp (fixed bottom-5 right-5, 64px). */}
        {foto && (
          <Link
            href={foto.modelo.href}
            className="absolute right-4 top-4 z-10 sm:top-auto sm:bottom-28 sm:right-5 inline-flex items-center gap-2 rounded-full bg-black/45 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-bg backdrop-blur-sm transition-colors hover:bg-black/65 sm:text-sm"
          >
            Celosía {foto.modelo.nombre} →
          </Link>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute left-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-bg backdrop-blur-sm transition-colors hover:bg-black/60 sm:flex"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Foto siguiente"
              className="absolute right-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-bg backdrop-blur-sm transition-colors hover:bg-black/60 sm:flex"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <p
              aria-live="polite"
              className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-mono text-xs tracking-widest text-bg/80 sm:bottom-9"
            >
              {current + 1} / {total}
            </p>
          </>
        )}

        {/* Indicador "ampliar" — en el celular invita a tocar la foto. */}
        <button
          type="button"
          onClick={() => setVisorAbierto(true)}
          aria-label="Ver en pantalla completa"
          className="absolute bottom-6 left-1/2 z-10 ml-16 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-bg backdrop-blur-sm transition-colors hover:bg-black/65 sm:bottom-8"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </button>
      </div>

      {/* Fuera del carrusel: su "isolate" dejaría al header y al botón de
          WhatsApp por encima del visor. */}
      {visorAbierto && (
        <Lightbox
          images={fotos}
          inicial={current}
          onClose={() => setVisorAbierto(false)}
          onCambio={alCambiarEnVisor}
          enlace={enlaceVisor}
        />
      )}
    </>
  );
}
