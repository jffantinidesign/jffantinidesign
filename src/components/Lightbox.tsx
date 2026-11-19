"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { IMG_QUALITY } from "@/lib/images";
import type { ImageItem } from "@/lib/content";

interface LightboxProps {
  images: ImageItem[];
  /** Índice con el que abre. */
  inicial: number;
  onClose: () => void;
  /** Avisa el índice visible (para que quien lo abrió quede en la misma foto). */
  onCambio?: (indice: number) => void;
  /** Link opcional por foto (ej. "Celosía Lua →" a la página del modelo). */
  enlace?: (indice: number) => { label: string; href: string } | undefined;
}

const UMBRAL = 50;

/**
 * Visor a pantalla completa para renders.
 * - Deslizar izquierda / derecha: anterior / siguiente (con vuelta).
 * - Deslizar hacia abajo, ✕, Esc o el botón "atrás" del celular: cierra
 *   (abrir el visor suma una entrada al historial para que "atrás" no salga
 *   de la página).
 * - Girar el celular: el render se ve horizontal a pantalla completa.
 * - Desktop: flechas en pantalla y del teclado.
 */
export function Lightbox({
  images,
  inicial,
  onClose,
  onCambio,
  enlace,
}: LightboxProps) {
  const [actual, setActual] = useState(inicial);
  const total = images.length;
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const inicio = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    onCambio?.(actual);
  }, [actual, onCambio]);

  const anterior = () => setActual((a) => (a - 1 + total) % total);
  const siguiente = () => setActual((a) => (a + 1) % total);
  // Cerrar = volver en el historial; el popstate desmonta el visor.
  const cerrar = () => window.history.back();

  // Historial ("atrás" cierra), bloqueo del scroll de fondo y foco.
  useEffect(() => {
    if (!window.history.state?.lightbox) {
      window.history.pushState({ ...window.history.state, lightbox: true }, "");
    }
    const onPop = () => onCloseRef.current();
    window.addEventListener("popstate", onPop);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const prevFocus = document.activeElement as HTMLElement | null;
    cerrarRef.current?.focus();

    return () => {
      window.removeEventListener("popstate", onPop);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, []);

  // Teclado.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") window.history.back();
      else if (e.key === "ArrowLeft") setActual((a) => (a - 1 + total) % total);
      else if (e.key === "ArrowRight") setActual((a) => (a + 1) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    inicio.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = inicio.current;
    inicio.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (Math.abs(dx) < UMBRAL || total < 2) return;
      if (dx < 0) siguiente();
      else anterior();
    } else if (dy > UMBRAL * 1.6) {
      cerrar();
    }
  };

  const img = images[actual];
  const link = enlace?.(actual);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visor de renders"
      className="fixed inset-0 z-[60] h-[100dvh] touch-none select-none bg-black text-bg"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Renders apilados con fundido. Solo se montan el actual y sus vecinos
          (precarga para deslizar), así una galería larga no carga todo junto. */}
      {images.map((im, i) => {
        const d = Math.abs(i - actual);
        if (d > 1 && d < total - 1) return null;
        return (
          <Image
            key={im.src}
            src={im.src}
            quality={IMG_QUALITY}
            alt={i === actual ? im.alt : ""}
            aria-hidden={i !== actual}
            fill
            sizes="100vw"
            className={`object-contain transition-opacity duration-300 ${i === actual ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}

      {/* Barra superior: contador + cerrar */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent px-4 py-3 sm:px-6 sm:py-4">
        <p
          className="font-mono text-xs tracking-widest text-bg/80"
          aria-live="polite"
        >
          {actual + 1} / {total}
        </p>
        <button
          ref={cerrarRef}
          type="button"
          onClick={cerrar}
          aria-label="Cerrar visor"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-bg transition-colors hover:bg-white/20"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      {/* Flechas (desde sm; en el celular se desliza con el dedo) */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={anterior}
            aria-label="Render anterior"
            className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:flex"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={siguiente}
            aria-label="Render siguiente"
            className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:flex"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </>
      )}

      {/* Pie: descripción + ayuda de gestos (se ocultan en horizontal en el celular) */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-6 pt-10 text-center max-lg:landscape:hidden sm:px-6">
        <p className="mx-auto max-w-xl text-sm text-bg/80">{img.alt}</p>
        {link && (
          <Link
            href={link.href}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-bg transition-colors hover:bg-white/20"
          >
            {link.label}
          </Link>
        )}
        <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-bg/50 sm:hidden">
          Deslizá para ver más · Girá el celular para verlo en grande
        </p>
      </div>
    </div>
  );
}
