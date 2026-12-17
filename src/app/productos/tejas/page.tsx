import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { IMG_QUALITY } from "@/lib/images";
import { tejas } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { SplitStory } from "@/components/SplitStory";
import { RenderGallery } from "@/components/RenderGallery";
import { JsonLd, itemListData, webPageData, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: tejas.meta.title,
  description: tejas.meta.description,
  path: "/productos/tejas",
  image: tejas.meta.ogImage,
  imageAlt: tejas.meta.ogAlt,
});

export default function TejasPage() {
  const { hero, modelos, descripcion, caracteristicas, galeria, cta } = tejas;

  return (
    <>
      <JsonLd
        data={webPageData({
          type: "CollectionPage",
          name: "Tejas cerámicas Colonial y Caribe",
          description: tejas.meta.description,
          path: "/productos/tejas",
        })}
      />
      <JsonLd data={itemListData(modelos.items.map((m) => ({ name: `Teja cerámica ${m.nombre}`, path: m.href })))} />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Productos", path: "/productos" },
          { name: "Tejas", path: "/productos/tejas" },
        ])}
      />

      {/* Hero — fotos de techos a pantalla completa (con fundido y swipe);
          texto y CTA anclados abajo a la izquierda, igual que en Celosías. */}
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

      {/* Modelos — Colonial y Caribe, cada uno con su foto de producto y
          enlace a su página. */}
      <Section background="bg" aria-labelledby="modelos-tejas-titulo">
        <h2 id="modelos-tejas-titulo" className="text-h2 text-text">
          {modelos.titulo}
        </h2>
        <p className="mt-2 max-w-2xl text-text-muted">{modelos.subcopy}</p>
        <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {modelos.items.map((m, i) => (
            <li key={m.slug}>
              <Reveal delay={i * 100}>
                <Link href={m.href} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-pieza">
                    <Image
                      src={m.img}
                      quality={IMG_QUALITY}
                      alt={m.imgLabel}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-5 text-h3 text-text">Teja {m.nombre}</h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-widest text-text/55">{m.resumen}</p>
                  <p className="mt-3 max-w-md text-text-muted">{m.descripcion}</p>
                  <span className="mt-4 inline-block font-mono text-sm font-semibold text-accent">
                    Ver Teja {m.nombre} →
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Descripción */}
      <SplitStory
        id="desc-titulo"
        eyebrow="Fantini"
        titulo={descripcion.titulo}
        parrafos={descripcion.parrafos}
        img={descripcion.img}
        imgLabel={descripcion.imgLabel}
        background="surface"
      />

      {/* Ventajas del cerámico — grilla de módulos sobre fondo oscuro, con
          la trama de grilla del manual de fondo. */}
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
