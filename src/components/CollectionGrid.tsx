import Link from "next/link";
import type { Ratio, TileItem } from "@/lib/content";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Reveal } from "@/components/Reveal";

interface CollectionGridProps {
  items: TileItem[];
  ratio?: Ratio;
  /** Columnas en desktop (2, 3, 4 o 5). */
  columns?: 2 | 3 | 4 | 5;
}

const colClass: Record<2 | 3 | 4 | 5, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5",
};

/**
 * Grilla de tiles imagen + nombre (+ descripción). Reutilizable para
 * Colecciones/tipos de teja/modelos de celosía/usos (ref. tuttocotte).
 */
export function CollectionGrid({ items, ratio = "4/3", columns = 3 }: CollectionGridProps) {
  return (
    <ul className={`grid grid-cols-1 gap-6 ${colClass[columns]}`}>
      {items.map((item, i) => {
        const inner = (
          <>
            <ImagePlaceholder ratio={ratio} label={item.imgLabel} />
            <h3 className="mt-4 text-h3 text-text">{item.nombre}</h3>
            {item.descripcion && (
              <p className="mt-1 text-sm leading-relaxed text-text-muted">{item.descripcion}</p>
            )}
          </>
        );
        return (
          <li key={item.nombre}>
            <Reveal delay={i * 60}>
              {item.href ? (
                <Link
                  href={item.href}
                  className="group block rounded-[var(--radius)] transition-transform duration-200 hover:-translate-y-1"
                >
                  {inner}
                  <span className="mt-2 inline-block font-mono text-sm font-semibold text-accent">
                    Ver más →
                  </span>
                </Link>
              ) : (
                inner
              )}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
