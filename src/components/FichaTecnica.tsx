import Link from "next/link";
import type { FichaItem } from "@/lib/content";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { tienePendiente } from "@/lib/pendiente";

interface FichaTecnicaProps {
  id: string;
  titulo: string;
  items: FichaItem[];
  /** Ilustración del modelo (SVG hueso de la marca) junto a la tabla. */
  ilustracion?: string;
  ilustracionAlt?: string;
  pendiente?: string;
  /** Link opcional debajo de la tabla (ej. al Manual de colocación). */
  enlace?: { label: string; href: string };
  /** Archivo descargable opcional (ej. manual en PDF), junto al enlace. */
  descarga?: { label: string; href: string };
}

/**
 * Ficha técnica tipo "plano": fondo oscuro con la grilla cuadrada del manual
 * (`.bg-grid` — reservada a secciones técnicas, explicativas y comparativas)
 * y una tabla campo → valor en líneas finas.
 */
export function FichaTecnica({ id, titulo, items, ilustracion, ilustracionAlt = "", pendiente, enlace, descarga }: FichaTecnicaProps) {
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
            {/* Solo filas con datos confirmados: las [PENDIENTE] no se muestran. */}
            {items.filter((item) => !tienePendiente(item.valor)).map((item) => (
              <div
                key={item.campo}
                className="grid grid-cols-1 gap-1 border-b border-bg/20 py-3 sm:grid-cols-[1fr_1.4fr] sm:gap-4"
              >
                <dt className="font-mono text-xs uppercase tracking-widest text-bg/60">{item.campo}</dt>
                <dd className="text-sm text-bg">{item.valor}</dd>
              </div>
            ))}
          </dl>
          {pendiente && !tienePendiente(pendiente) && <p className="mt-4 text-xs text-bg/50">{pendiente}</p>}
          {(enlace || descarga) && (
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:gap-8">
              {enlace && (
                <Link
                  href={enlace.href}
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-bg underline decoration-bg/40 underline-offset-4 transition-colors hover:decoration-bg sm:text-sm"
                >
                  {enlace.label}
                </Link>
              )}
              {descarga && (
                <a
                  href={descarga.href}
                  download
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-bg underline decoration-bg/40 underline-offset-4 transition-colors hover:decoration-bg sm:text-sm"
                >
                  {descarga.label}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
