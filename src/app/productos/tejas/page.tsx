import type { Metadata } from "next";
import { tejas } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { CollectionGrid } from "@/components/CollectionGrid";
import { Accordion } from "@/components/Accordion";
import { JsonLd, productData, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: tejas.meta.title,
  description: tejas.meta.description,
  alternates: { canonical: "/productos/tejas" },
};

export default function TejasPage() {
  const { hero, descripcion, comoSeFabrica, catalogo, caracteristicas, cta } = tejas;

  return (
    <>
      <JsonLd
        data={productData({
          name: "Tejas coloniales cerámicas",
          description: tejas.meta.description,
          url: `${SITE_URL}/productos/tejas`,
        })}
      />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Productos", path: "/productos" },
          { name: "Tejas", path: "/productos/tejas" },
        ])}
      />

      {/* Hero de producto */}
      <Section background="surface">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              {hero.kicker}
            </p>
            <h1 className="mt-4 text-h1 text-text">{hero.titulo}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-muted">{hero.subcopy}</p>
            <p className="mt-4 text-sm font-medium text-text">{hero.disponibilidad}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.ctaPrimario.href}>{hero.ctaPrimario.label}</Button>
              <Button href={hero.ctaSecundario.href} variant="ghost">
                {hero.ctaSecundario.label}
              </Button>
            </div>
          </div>
          <Reveal>
            <ImagePlaceholder ratio="4/3" label={hero.imgLabel} />
          </Reveal>
        </div>
      </Section>

      {/* Descripción */}
      <Section background="bg" aria-labelledby="desc-titulo">
        <div className="max-w-3xl">
          <h2 id="desc-titulo" className="text-h2 text-text">
            {descripcion.titulo}
          </h2>
          <div className="mt-6 space-y-4">
            {descripcion.parrafos.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-text-muted">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* Cómo se fabrica */}
      <Section background="surface" aria-labelledby="fabrica-titulo">
        <h2 id="fabrica-titulo" className="text-h2 text-text">
          {comoSeFabrica.titulo}
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {comoSeFabrica.pasos.map((paso, i) => (
            <Reveal key={paso.titulo} delay={i * 60} as="li">
              <span className="text-sm font-semibold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-h3 text-text">{paso.titulo}</h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">{paso.texto}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Catálogo por tipo */}
      <Section background="bg" aria-labelledby="catalogo-titulo">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="catalogo-titulo" className="text-h2 text-text">
            {catalogo.titulo}
          </h2>
          <p className="text-xs text-text-muted">{catalogo.pendiente}</p>
        </div>
        <div className="mt-10">
          <CollectionGrid items={catalogo.items} ratio="4/3" columns={4} />
        </div>
      </Section>

      {/* Características técnicas (acordeón) */}
      <Section background="surface" aria-labelledby="carac-titulo">
        <h2 id="carac-titulo" className="text-h2 text-text">
          {caracteristicas.titulo}
        </h2>
        <div className="mt-8 max-w-3xl">
          <Accordion
            items={caracteristicas.items.map((c) => ({
              titulo: c.titulo,
              contenido: <p>{c.descripcion}</p>,
            }))}
          />
        </div>
      </Section>

      {/* CTA */}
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
