import type { ReactNode } from "react";

interface CardProps {
  titulo: string;
  children: ReactNode;
  /** Ícono o adorno opcional arriba del título. */
  icon?: ReactNode;
  className?: string;
}

/** Tarjeta de contenido reutilizable (valores, características). */
export function Card({ titulo, children, icon, className = "" }: CardProps) {
  return (
    <div
      className={`h-full rounded-[var(--radius)] border border-border bg-bg p-6 transition-shadow duration-200 hover:shadow-md ${className}`}
    >
      {icon && <div className="mb-4 text-accent">{icon}</div>}
      <h3 className="text-h3 text-text">{titulo}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">{children}</p>
    </div>
  );
}
