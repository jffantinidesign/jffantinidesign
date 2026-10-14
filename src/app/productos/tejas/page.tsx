import type { Metadata } from "next";
import Image from "next/image";
import { tejas } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { ProductGallery } from "@/components/ProductGallery";
import { SplitStory } from "@/components/SplitStory";
import { AccordionMedia } from "@/components/AccordionMedia";
import { FichaTecnica } from "@/components/FichaTecnica";
import { RenderGallery } from "@/components/RenderGallery";
import { JsonLd, productData, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: tejas.meta.title,
  description: tejas.meta.description,
  alternates: { canonical: "/productos/tejas" },
};

export default function TejasPage() {
  const { hero, descripcion, comoSeFabrica, caracteristicas, ficha, galeria, cta } = tejas;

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
      <Section background="dark">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-surface">
              {hero.kicker}
            </p>
            <h1 className="mt-4 text-h1 text-bg">{hero.titulo}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-bg/75">{hero.subcopy}</p>
            <p className="mt-4 text-sm font-medium text-bg/90">{hero.disponibilidad}</p>
            <div className="mt-8">
              <Button href={hero.cta.href}>{hero.cta.label}</Button>
            </div>
          </div>
          <Reveal>
            <ProductGallery images={hero.imagenes} dark />
          </Reveal>
        </div>
      </Section>

      {/* Descripción */}
      <SplitStory
        id="desc-titulo"
        eyebrow={hero.kicker}
        titulo={descripcion.titulo}
        parrafos={descripcion.parrafos}
        img={descripcion.img}
        imgLabel={descripcion.imgLabel}
        background="bg"
      />

      {/* Cómo se fabrica */}
      <AccordionMedia
        id="fabrica-titulo"
        eyebrow="Proceso"
        titulo={comoSeFabrica.titulo}
        items={comoSeFabrica.pasos.map((paso) => ({
          titulo: paso.titulo,
          contenido: <p>{paso.texto}</p>,
        }))}
        img={comoSeFabrica.img}
        imgLabel={comoSeFabrica.imgLabel}
        background="surface"
        mediaFit="full"
      />

      {/* Características técnicas — grilla de módulos cuadrados tipo "plano"
          sobre fondo oscuro, con la trama de grilla del manual de fondo. */}
      <Section background="dark" className="bg-grid" aria-labelledby="carac-titulo">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="carac-titulo" className="text-h2 text-bg">
            {caracteristicas.titulo}
          </h2>
          <p className="max-w-md text-xs text-bg/50">{caracteristicas.subcopy}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {caracteristicas.items.map((item, i) => (
            <Reveal key={item.titulo} delay={i * 60}>
              <Card
                titulo={item.titulo}
                tone="dark"
                icon={
                  <span className="font-mono text-xs tracking-widest text-surface">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                }
              >
                {item.descripcion}
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Ficha técnica — fondo cuadriculado (sección técnica) */}
      <FichaTecnica id="ficha-titulo" titulo={ficha.titulo} items={ficha.items} pendiente={ficha.pendiente} />

      {/* Galería */}
      <Section background="bg" aria-labelledby="galeria-titulo" className="!pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">Aplicaciones</p>
        <h2 id="galeria-titulo" className="mt-2 text-h2 text-text">
          {galeria.titulo}
        </h2>
      </Section>
      <div className="bg-bg">
        <RenderGallery images={galeria.imagenes} />
      </div>

      {/* CTA */}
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
