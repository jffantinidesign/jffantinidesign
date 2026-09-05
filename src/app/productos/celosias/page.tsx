import type { Metadata } from "next";
import Image from "next/image";
import { celosias } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { CollectionGrid } from "@/components/CollectionGrid";
import { ProductGallery } from "@/components/ProductGallery";
import { SplitStory } from "@/components/SplitStory";
import { AccordionMedia } from "@/components/AccordionMedia";
import { JsonLd, productData, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: celosias.meta.title,
  description: celosias.meta.description,
  alternates: { canonical: "/productos/celosias" },
};

export default function CelosiasPage() {
  const { hero, queEs, modelos, ventajas, usos, instalacion, cta } = celosias;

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
            <span className="inline-block rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-bg">
              {hero.kicker}
            </span>
            <h1 className="mt-5 text-h1 text-bg">{hero.titulo}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bg/80">{hero.subcopy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.ctaPrimario.href}>{hero.ctaPrimario.label}</Button>
              <Button href={hero.ctaSecundario.href} variant="ghost" className="!border-bg/30 !text-bg hover:!bg-bg/10">
                {hero.ctaSecundario.label}
              </Button>
            </div>
          </div>
          <ProductGallery images={hero.imagenes} dark />
        </div>
      </Section>

      {/* Modelos disponibles — protagonismo temprano para los 5 diseños del manual */}
      <Section background="bg" aria-labelledby="modelos-titulo" id="modelos">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="modelos-titulo" className="text-h2 text-text">
              {modelos.titulo}
            </h2>
            <p className="mt-2 max-w-2xl text-text-muted">{modelos.subcopy}</p>
          </div>
          <p className="text-xs text-text-muted">{modelos.pendiente}</p>
        </div>
        <div className="mt-10">
          <CollectionGrid items={modelos.items} ratio="1/1" columns={5} />
        </div>
      </Section>

      {/* Qué es */}
      <SplitStory
        id="quees-titulo"
        eyebrow={hero.kicker}
        titulo={queEs.titulo}
        parrafos={queEs.parrafos}
        img={queEs.img}
        imgLabel={queEs.imgLabel}
        reverse
        background="bg"
      />

      {/* Ventajas vs Durlock (comparativa) */}
      <Section background="surface" aria-labelledby="ventajas-titulo">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="ventajas-titulo" className="text-h2 text-text">
            {ventajas.titulo}
          </h2>
          <p className="text-xs text-text-muted">{ventajas.pendiente}</p>
        </div>
        {/* Encabezado de columnas — visible desde tablet, las tarjetas llevan su propia etiqueta en mobile */}
        <div className="mt-8 hidden gap-4 px-5 sm:grid sm:grid-cols-[1fr_1.2fr_1.2fr]">
          <span />
          <span className="text-h3 text-accent">Celosía cerámica</span>
          <span className="text-h3 text-text-muted">Durlock</span>
        </div>

        <div className="mt-4 space-y-3 sm:mt-2">
          {ventajas.filas.map((fila, i) => (
            <Reveal key={fila.criterio} delay={i * 40}>
              <div className="rounded-[var(--radius)] bg-bg p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:grid sm:grid-cols-[1fr_1.2fr_1.2fr] sm:items-center sm:gap-4">
                <h3 className="font-semibold text-text">{fila.criterio}</h3>
                <div className="mt-3 sm:mt-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent sm:hidden">
                    Celosía cerámica
                  </p>
                  <p className="mt-1 text-sm text-text sm:mt-0">{fila.celosia}</p>
                </div>
                <div className="mt-3 sm:mt-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted sm:hidden">
                    Durlock
                  </p>
                  <p className="mt-1 text-sm text-text-muted sm:mt-0">{fila.durlock}</p>
                </div>
              </div>
            </Reveal>
          ))}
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

      {/* Instalación (acordeón + foto) */}
      <AccordionMedia
        id="instal-titulo"
        eyebrow="Instalación"
        titulo={instalacion.titulo}
        intro={instalacion.pendiente}
        items={instalacion.pasos.map((paso) => ({
          titulo: `${paso.n} — ${paso.titulo}`,
          contenido: <p>{paso.texto}</p>,
        }))}
        img={instalacion.img}
        imgLabel={instalacion.imgLabel}
        reverse
        background="surface"
      />

      {/* CTA fuerte */}
      <Section background="accent" full className="relative isolate overflow-hidden">
        <Image
          src="/brand/patterns/Fantini-Pattern-negativo.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-10"
        />
        <div className="container-app flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-h2 text-bg">{cta.titulo}</h2>
            <p className="mt-2 text-bg/85">{cta.subcopy}</p>
          </div>
          <Button href={cta.cta.href} variant="dark" className="shrink-0">
            {cta.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
