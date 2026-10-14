import type { Metadata } from "next";
import Image from "next/image";
import { tejas } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { HeroSlideshow } from "@/components/HeroSlideshow";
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

      {/* Hero — fotos de tejas a pantalla completa (con fundido y swipe);
          kicker, título, frase y CTA anclados abajo a la izquierda, igual
          que en Celosías y la Galería virtual. */}
      <Section background="dark" full className="!py-0">
        <HeroSlideshow images={hero.imagenes}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/15 to-transparent"
          />
          <div className="container-app relative z-10 pb-20 sm:pb-24">
            <p className="galeria-intro font-mono text-sm font-semibold uppercase tracking-widest text-bg/80">
              {hero.kicker}
            </p>
            <h1 className="galeria-intro mt-3 max-w-2xl text-h1 text-bg" style={{ animationDelay: "150ms" }}>
              {hero.titulo}
            </h1>
            <p
              className="galeria-intro mt-5 max-w-xl text-base leading-relaxed text-bg/85 sm:text-lg"
              style={{ animationDelay: "300ms" }}
            >
              {hero.subcopy}
            </p>
            <p
              className="galeria-intro mt-3 font-mono text-xs uppercase tracking-widest text-bg/70"
              style={{ animationDelay: "400ms" }}
            >
              {hero.disponibilidad}
            </p>
            <div className="galeria-intro mt-8" style={{ animationDelay: "500ms" }}>
              <Button href={hero.cta.href}>{hero.cta.label}</Button>
            </div>
          </div>
        </HeroSlideshow>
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
