"use client";

import { useState } from "react";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import type { SistemaColocacion } from "@/lib/content";

interface ColocacionTejasProps {
  sistemas: SistemaColocacion[];
}

/**
 * Instrucciones de colocación de tejas con selector de tipo de techo
 * (ref. sitio anterior de Tejas Fantini): lista numerada de capas a un lado y
 * el esquema con los mismos números del otro. Las pestañas siguen el patrón
 * ARIA de tabs (flechas izquierda/derecha para cambiar).
 */
export function ColocacionTejas({ sistemas }: ColocacionTejasProps) {
  const [activo, setActivo] = useState(0);
  const sistema = sistemas[activo];

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div>
        <div
          role="tablist"
          aria-label="Tipo de techo"
          className="inline-flex rounded-full border border-border p-1"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setActivo((a) => (a + 1) % sistemas.length);
            if (e.key === "ArrowLeft") setActivo((a) => (a - 1 + sistemas.length) % sistemas.length);
          }}
        >
          {sistemas.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={i === activo}
              aria-controls={`panel-${s.id}`}
              tabIndex={i === activo ? 0 : -1}
              onClick={() => setActivo(i)}
              className={`rounded-full px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest transition-colors sm:text-sm ${
                i === activo ? "bg-accent text-bg" : "text-text hover:bg-surface"
              }`}
            >
              {s.nombre}
            </button>
          ))}
        </div>

        <ol
          key={sistema.id}
          id={`panel-${sistema.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${sistema.id}`}
          className="gallery-fade-text mt-8 border-t border-border"
        >
          {sistema.capas.map((capa, i) => (
            <li key={capa} className="flex items-center gap-4 border-b border-border py-3">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-bg"
              >
                {i + 1}
              </span>
              <span className="text-sm uppercase tracking-wide text-text sm:text-base">{capa}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="relative aspect-[3/2] w-full">
        <Image
          key={sistema.img}
          src={sistema.img}
          quality={IMG_QUALITY}
          alt={sistema.imgLabel}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="gallery-fade object-contain"
        />
      </div>
    </div>
  );
}
