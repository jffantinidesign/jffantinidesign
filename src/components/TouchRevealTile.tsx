"use client";

import { useState, type ReactNode, type HTMLAttributes } from "react";

interface TouchRevealTileProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Clases que se suman al propio tile mientras está "activado" por toque. */
  touchedClassName?: string;
}

/**
 * Como HoverRevealLink pero sin navegación: para tiles con hover-crossfade
 * que no linkean a ningún lado (p. ej. los íconos de "Modelos de celosía").
 * En touch no hay hover, así que la foto que se revela al pasar el mouse
 * nunca se veía. Acá cada toque alterna el estado hover (clase `is-touched`
 * — usar variantes `group-[.is-touched]:` en los hijos) ya que, al no haber
 * link, no existe un "segundo toque" que navegue. En desktop no cambia nada:
 * el hover real sigue mandando.
 */
export function TouchRevealTile({
  className = "",
  touchedClassName = "",
  onClick,
  children,
  ...props
}: TouchRevealTileProps) {
  const [touched, setTouched] = useState(false);

  return (
    <div
      {...props}
      className={`${className} ${touched ? `is-touched ${touchedClassName}` : ""}`}
      onClick={(e) => {
        const noHover = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
        if (noHover) {
          setTouched((t) => !t);
        }
        onClick?.(e);
      }}
    >
      {children}
    </div>
  );
}
