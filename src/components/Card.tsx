import type { ReactNode } from "react";

interface CardProps {
  titulo: string;
  children: ReactNode;
  /** Ícono o adorno opcional arriba del título. */
  icon?: ReactNode;
  /** Tono de la tarjeta: clara (por defecto) u oscura con textos claros. */
  tone?: "light" | "dark";
  className?: string;
}

/** Tarjeta de contenido reutilizable (valores, características). */
export function Card({ titulo, children, icon, tone = "light", className = "" }: CardProps) {
  const dark = tone === "dark";
  return (
    <div
      className={`h-full rounded-[var(--radius)] border p-6 transition-shadow duration-200 hover:shadow-md ${
        dark ? "border-bg/10 bg-bg/5" : "border-border bg-bg"
      } ${className}`}
    >
      {icon && <div className={`mb-4 ${dark ? "text-surface" : "text-accent"}`}>{icon}</div>}
      <h3 className={`text-h3 ${dark ? "text-bg" : "text-text"}`}>{titulo}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-bg/80" : "text-text-muted"}`}>{children}</p>
    </div>
  );
}
