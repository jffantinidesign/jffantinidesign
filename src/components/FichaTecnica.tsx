import type { FichaItem } from "@/lib/content";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

interface FichaTecnicaProps {
  id: string;
  titulo: string;
  items: FichaItem[];
  /** Ilustración del modelo (SVG hueso de la marca) junto a la tabla. */
  ilustracion?: string;
  ilustracionAlt?: string;
  pendiente?: string;
}

/**
 * Ficha técnica tipo "plano": fondo oscuro con la grilla cuadrada del manual
 * (`.bg-grid` — reservada a secciones técnicas, explicativas y comparativas)
 * y una tabla campo → valor en líneas finas.
 */
export function FichaTecnica({ id, titulo, items, ilustracion, ilustracionAlt = "", pendiente }: FichaTecnicaProps) {
  return (
    <Section background="dark" className="bg-grid" aria-labelledby={id}>
      <div className={`grid grid-cols-1 gap-12 ${ilustracion ? "lg:grid-cols-[1fr_1.4fr] lg:items-center" : ""}`}>
        {ilustracion && (
          <Reveal className="mx-auto w-full max-w-xs lg:max-w-sm">
            {/* SVG local de la marca — se sirve como <img> (sin dangerouslyAllowSVG). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ilustracion} alt={ilustracionAlt} className="h-auto w-full" loading="lazy" />
          </Reveal>
        )}
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-bg/60">Especificaciones</p>
          <h2 id={id} className="mt-2 text-h2 text-bg">
            {titulo}
          </h2>
          <dl className="mt-8 border-t border-bg/20">
            {items.map((item) => (
              <div
                key={item.campo}
                className="grid grid-cols-1 gap-1 border-b border-bg/20 py-3 sm:grid-cols-[1fr_1.4fr] sm:gap-4"
              >
                <dt className="font-mono text-xs uppercase tracking-widest text-bg/60">{item.campo}</dt>
                <dd className="text-sm text-bg">{item.valor}</dd>
              </div>
            ))}
          </dl>
          {pendiente && <p className="mt-4 text-xs text-bg/50">{pendiente}</p>}
        </div>
      </div>
    </Section>
  );
}
