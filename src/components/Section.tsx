import type { ElementType, ReactNode } from "react";

type Background = "bg" | "surface" | "dark" | "accent";

const backgrounds: Record<Background, string> = {
  bg: "bg-bg text-text",
  surface: "bg-surface text-text",
  dark: "bg-dark text-white",
  accent: "bg-accent text-white",
};

interface SectionProps {
  children: ReactNode;
  /** Fondo de la sección (secciones alternas usan `surface`). */
  background?: Background;
  /** Etiqueta del landmark; por defecto <section>. */
  as?: ElementType;
  /** Ancho completo sin el contenedor centrado (para bandas a sangre). */
  full?: boolean;
  className?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

/** Envoltorio de sección con variantes de fondo y padding vertical consistente. */
export function Section({
  children,
  background = "bg",
  as: Tag = "section",
  full = false,
  className = "",
  ...rest
}: SectionProps) {
  return (
    <Tag className={`${backgrounds[background]} py-16 sm:py-24 ${className}`} {...rest}>
      {full ? children : <div className="container-app">{children}</div>}
    </Tag>
  );
}
