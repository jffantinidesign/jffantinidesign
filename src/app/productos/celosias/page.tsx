import type { Metadata } from "next";
import Image from "next/image";
import { celosias } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { CollectionGrid } from "@/components/CollectionGrid";
import { ProductGallery } from "@/components/ProductGallery";
import { UsosGallery } from "@/components/UsosGallery";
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
            <h1 className="text-h1 text-bg">{hero.titulo}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bg/80">{hero.subcopy}</p>
            <div className="mt-8">
              <Button href={hero.cta.href}>{hero.cta.label}</Button>
            </div>
          </div>
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-16 -inset-y-24 -z-10 opacity-[0.16]"
              style={{
                backgroundImage: "url(/brand/patterns/Fantini-Pattern-negativo.png)",
                backgroundSize: "260%",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
            <ProductGallery images={hero.imagenes} dark />
          </div>
        </div>
      </Section>

      {/* Modelos disponibles — fondo oscuro con grilla del manual; los íconos
          de cada modelo flotan sobre la trama (sin recuadros) */}
      <Section background="dark" className="bg-grid" aria-labelledby="modelos-titulo" id="modelos">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="modelos-titulo" className="text-h2 text-bg">
              {modelos.titulo}
            </h2>
            <p className="mt-2 max-w-2xl text-bg/70">{modelos.subcopy}</p>
          </div>
          <p className="text-xs text-bg/50">{modelos.pendiente}</p>
        </div>
        <div className="mt-10">
          <CollectionGrid items={modelos.items} ratio="1/1" columns={5} fit="contain" tone="dark" />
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

      {/* Ventajas vs Durlock (comparativa) — fondo oscuro con el patrón del manual */}
      <Section
        background="dark"
        full
        aria-labelledby="ventajas-titulo"
        className="relative isolate overflow-hidden"
      >
        <Image
          src="/brand/patterns/Fantini-Pattern-negativo.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-10"
        />
        <div className="container-app">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 id="ventajas-titulo" className="text-h2 text-bg">
              {ventajas.titulo}
            </h2>
            <p className="text-xs text-bg/50">{ventajas.pendiente}</p>
          </div>
          {/* Encabezado de columnas — visible desde tablet, las tarjetas llevan su propia etiqueta en mobile */}
          <div className="mt-8 hidden gap-4 px-5 sm:grid sm:grid-cols-[1fr_1.2fr_1.2fr]">
            <span />
            <span className="text-h3 text-bg">Celosía cerámica</span>
            <span className="text-h3 text-bg/55">Durlock</span>
          </div>

          <div className="mt-4 space-y-3 sm:mt-2">
            {ventajas.filas.map((fila, i) => (
              <Reveal key={fila.criterio} delay={i * 40}>
                <div className="rounded-[var(--radius)] border border-white/10 bg-white/[0.05] p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.08] sm:grid sm:grid-cols-[1fr_1.2fr_1.2fr] sm:items-center sm:gap-4">
                  <h3 className="font-semibold text-bg">{fila.criterio}</h3>
                  <div className="mt-3 sm:mt-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-bg/70 sm:hidden">
                      Celosía cerámica
                    </p>
                    <p className="mt-1 text-sm text-bg sm:mt-0">{fila.celosia}</p>
                  </div>
                  <div className="mt-3 sm:mt-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-bg/50 sm:hidden">
                      Durlock
                    </p>
                    <p className="mt-1 text-sm text-bg/60 sm:mt-0">{fila.durlock}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Usos */}
      <Section background="bg" aria-labelledby="usos-titulo">
        <h2 id="usos-titulo" className="text-h2 text-text">
          {usos.titulo}
        </h2>
        <div className="mt-8">
          <UsosGallery categorias={usos.categorias} />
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
