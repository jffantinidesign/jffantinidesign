"use client";

import { useRef, type TouchEvent } from "react";

/** Distancia horizontal mínima (px) para considerar un gesto como deslizamiento. */
const UMBRAL = 40;

/**
 * Detecta un deslizamiento horizontal con el dedo (izquierda / derecha) y
 * llama a `onNext` / `onPrev`. Si el gesto es mayormente vertical se ignora,
 * así el scroll de la página sigue funcionando. Usar junto con la clase
 * `touch-pan-y` en el elemento para que el navegador no robe el gesto.
 */
export function useSwipe(onPrev: () => void, onNext: () => void) {
  const inicio = useRef<{ x: number; y: number } | null>(null);

  return {
    onTouchStart: (e: TouchEvent) => {
      const t = e.touches[0];
      inicio.current = { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e: TouchEvent) => {
      const start = inicio.current;
      inicio.current = null;
      if (!start) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (Math.abs(dx) < UMBRAL || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) onNext();
      else onPrev();
    },
  };
}
