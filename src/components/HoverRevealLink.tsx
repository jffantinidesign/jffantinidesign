"use client";

import Link from "next/link";
import { useState, type ComponentPropsWithoutRef } from "react";

type LinkProps = ComponentPropsWithoutRef<typeof Link>;

interface HoverRevealLinkProps extends LinkProps {
  /** Clases que se suman al propio link cuando ya se activó por toque (ver abajo). */
  touchedClassName?: string;
}

/**
 * <Link> para tiles con un estado "hover" que esconde contenido real (p. ej.
 * el crossfade a otra foto en las líneas de producto del home): en touch no
 * existe el hover, así que ese contenido nunca se veía y el primer toque ya
 * navegaba. Acá el primer toque revela el estado hover (agrega la clase
 * `is-touched` al link — usar variantes `group-[.is-touched]:` en los hijos,
 * o `touchedClassName` para estilos en el propio link) sin navegar; el
 * segundo toque sigue el link con normalidad. En desktop (hay hover real)
 * se comporta como un <Link> común: un solo click navega.
 *
 * Reservado para tiles donde el hover oculta contenido real (otra imagen).
 * Para flourishes puramente decorativos (zoom, elevación) sin info oculta,
 * usar <Link> normal — el segundo toque sería fricción sin beneficio.
 */
export function HoverRevealLink({
  className = "",
  touchedClassName = "",
  onClick,
  children,
  ...props
}: HoverRevealLinkProps) {
  const [touched, setTouched] = useState(false);

  return (
    <Link
      {...props}
      className={`${className} ${touched ? `is-touched ${touchedClassName}` : ""}`}
      onClick={(e) => {
        const noHover = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
        if (noHover && !touched) {
          e.preventDefault();
          setTouched(true);
          return;
        }
        onClick?.(e);
      }}
    >
      {children}
    </Link>
  );
}
