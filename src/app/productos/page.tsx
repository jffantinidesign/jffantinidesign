import Link from "next/link";
import type { Metadata } from "next";
import { productosHub } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export const metadata: Metadata = {
  title: productosHub.meta.title,
  description: productosHub.meta.description,
  alternates: { canonical: "/productos" },
};

export default function ProductosPage() {
  const { hero, bloques } = productosHub;

  return (
    <>
      <Section background="surface">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">{hero.kicker}</p>
        <h1 className="mt-4 text-h1 text-text">{hero.titulo}</h1>
        <p className="mt-5 max-w-2xl text-lg text-text-muted">{hero.subcopy}</p>
      </Section>

      <Section background="bg">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {bloques.map((b) => (
            <Reveal key={b.nombre}>
              <article className="flex h-full flex-col rounded-[var(--radius)] border border-border bg-bg p-5">
                <div className="relative">
                  <ImagePlaceholder ratio="4/3" label={b.imgLabel} />
                  {b.nuevo && (
                    <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                      Nuevo
                    </span>
                  )}
                </div>
                <h2 className="mt-6 text-h2 text-text">{b.nombre}</h2>
                <p className="mt-3 flex-1 text-base leading-relaxed text-text-muted">
                  {b.descripcion}
                </p>
                <div className="mt-6">
                  <Button href={b.href}>{b.cta}</Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section background="accent">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="text-h2 text-white">¿Tenés un proyecto en mente?</h2>
          <Button href="/contacto" variant="dark" className="shrink-0">
            Pedir presupuesto
          </Button>
        </div>
      </Section>
    </>
  );
}
