import type { Metadata } from "next";
import { celosias } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { CollectionGrid } from "@/components/CollectionGrid";
import { JsonLd, productData, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: celosias.meta.title,
  description: celosias.meta.description,
  alternates: { canonical: "/productos/celosias" },
};

export default function CelosiasPage() {
  const { hero, queEs, ventajas, usos, instalacion, cta } = celosias;

  return (
    <>
      <JsonLd
        data={productData({
          name: "Celosías cerámicas",
          description: celosias.meta.description,
          url: `${SITE_URL}/productos/celosias`,
        })}
      />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Productos", path: "/productos" },
          { name: "Celosías", path: "/productos/celosias" },
        ])}
      />

      {/* Hero destacado (entrada más elaborada — producto estrella) */}
      <Section background="dark" className="overflow-hidden">
        <div className="hero-rise grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              {hero.kicker}
            </span>
            <h1 className="mt-5 text-h1 text-white">{hero.titulo}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{hero.subcopy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.ctaPrimario.href}>{hero.ctaPrimario.label}</Button>
              <Button href={hero.ctaSecundario.href} variant="ghost" className="border-white/30 text-white hover:bg-white/10">
                {hero.ctaSecundario.label}
              </Button>
            </div>
          </div>
          <ImagePlaceholder ratio="4/3" label={hero.imgLabel} className="border-white/20 bg-white/5 text-white/60" />
        </div>
      </Section>

      {/* Qué es */}
      <Section background="bg" aria-labelledby="quees-titulo">
        <div className="max-w-3xl">
          <h2 id="quees-titulo" className="text-h2 text-text">
            {queEs.titulo}
          </h2>
          <div className="mt-6 space-y-4">
            {queEs.parrafos.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-text-muted">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* Ventajas vs Durlock (comparativa) */}
      <Section background="surface" aria-labelledby="ventajas-titulo">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="ventajas-titulo" className="text-h2 text-text">
            {ventajas.titulo}
          </h2>
          <p className="text-xs text-text-muted">{ventajas.pendiente}</p>
        </div>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 pr-4 font-semibold text-text-muted"> </th>
                <th className="py-4 pr-4 text-h3 text-accent">Celosía cerámica</th>
                <th className="py-4 pr-4 text-h3 text-text-muted">Durlock</th>
              </tr>
            </thead>
            <tbody>
              {ventajas.filas.map((fila) => (
                <tr key={fila.criterio} className="border-b border-border">
                  <th scope="row" className="py-4 pr-4 font-semibold text-text">
                    {fila.criterio}
                  </th>
                  <td className="py-4 pr-4 text-text">{fila.celosia}</td>
                  <td className="py-4 pr-4 text-text-muted">{fila.durlock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Usos */}
      <Section background="bg" aria-labelledby="usos-titulo">
        <h2 id="usos-titulo" className="text-h2 text-text">
          {usos.titulo}
        </h2>
        <div className="mt-10">
          <CollectionGrid items={usos.items} ratio="4/3" columns={3} />
        </div>
      </Section>

      {/* Instalación (pasos numerados reales) */}
      <Section background="surface" aria-labelledby="instal-titulo">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="instal-titulo" className="text-h2 text-text">
            {instalacion.titulo}
          </h2>
          <p className="text-xs text-text-muted">{instalacion.pendiente}</p>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {instalacion.pasos.map((paso, i) => (
            <Reveal key={paso.n} delay={i * 80} as="li">
              <span className="text-h1 font-semibold leading-none text-accent/25">{paso.n}</span>
              <h3 className="mt-3 text-h3 text-text">{paso.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{paso.texto}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* CTA fuerte */}
      <Section background="accent">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-h2 text-white">{cta.titulo}</h2>
            <p className="mt-2 text-white/85">{cta.subcopy}</p>
          </div>
          <Button href={cta.cta.href} variant="dark" className="shrink-0">
            {cta.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
