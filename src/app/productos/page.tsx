import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { productosHub, celosias, ctaPresupuesto } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { CollectionGrid } from "@/components/CollectionGrid";

export const metadata: Metadata = {
  title: productosHub.meta.title,
  description: productosHub.meta.description,
  alternates: { canonical: "/productos" },
};

export default function GaleriaVirtualPage() {
  const { hero, destacadas, modelos, celosiasBloque, tejas } = productosHub;

  return (
    <>
      {/* Inicio — las 5 destacadas (renders) a pantalla completa en slideshow;
          título y bienvenida entran suave, anclados abajo a la izquierda. */}
      <Section background="dark" full className="!py-0">
        <HeroSlideshow images={destacadas.imagenes}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/15 to-transparent"
          />
          <div className="container-app relative z-10 pb-20 sm:pb-24">
            <p className="galeria-intro font-mono text-sm font-semibold uppercase tracking-widest text-bg/80">
              {hero.kicker}
            </p>
            <h1 className="galeria-intro mt-3 text-h1 text-bg" style={{ animationDelay: "150ms" }}>
              {hero.titulo}
            </h1>
            <p
              className="galeria-intro mt-5 max-w-2xl text-base leading-relaxed text-bg/85 sm:text-lg"
              style={{ animationDelay: "350ms" }}
            >
              {hero.subcopy}
            </p>
          </div>
        </HeroSlideshow>
      </Section>

      {/* Modelos de celosía — mismo armado que en /productos/celosias: ícono de
          reposo sobre fondo oscuro y foto de la pieza al pasar el cursor. */}
      <Section background="dark" aria-labelledby="modelos-titulo" id="modelos">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="modelos-titulo" className="text-h2 text-bg">
              {modelos.titulo}
            </h2>
            <p className="mt-2 max-w-2xl text-bg/70">{modelos.subcopy}</p>
          </div>
          <Link
            href={modelos.linkGeneral.href}
            className="font-mono text-xs font-semibold uppercase tracking-widest text-bg/80 underline decoration-bg/30 underline-offset-4 hover:text-bg hover:decoration-bg"
          >
            {modelos.linkGeneral.label} →
          </Link>
        </div>
        <div className="mt-10">
          <CollectionGrid items={celosias.modelos.items} ratio="1/1" columns={5} fit="contain" tone="dark" />
        </div>
      </Section>

      {/* Celosías — franja a sangre hacia la página general, con el texto del
          lado derecho (espejo de la franja de Tejas). */}
      <Section background="dark" full className="overflow-x-clip !py-0" aria-label={celosiasBloque.nombre}>
        <Reveal variant="right">
          <Link
            href={celosiasBloque.href}
            className="group relative block h-[62vh] min-h-[420px] max-h-[640px] overflow-hidden"
          >
            <Image
              src={celosiasBloque.img}
              alt={celosiasBloque.imgLabel}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/75 via-black/35 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-end">
              <div className="max-w-xl p-8 text-right sm:p-12 lg:p-16">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-bg/70">
                  {celosiasBloque.kicker}
                </p>
                <h2 className="mt-2 text-h1 text-bg">{celosiasBloque.nombre}</h2>
                <p className="mt-3 text-lg leading-relaxed text-bg/85">{celosiasBloque.descripcion}</p>
                <span className="mt-6 inline-block font-mono text-sm font-semibold text-bg">
                  {celosiasBloque.cta} →
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </Section>

      {/* Tejas — al final */}
      <Section background="surface" full className="!py-0" aria-label={tejas.nombre}>
        <Reveal variant="left">
          <Link href={tejas.href} className="group relative block h-[62vh] min-h-[420px] max-h-[640px] overflow-hidden">
            <Image
              src={tejas.img}
              alt={tejas.imgLabel}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-xl p-8 sm:p-12 lg:p-16">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-bg/70">{tejas.kicker}</p>
                <h2 className="mt-2 text-h1 text-bg">{tejas.nombre}</h2>
                <p className="mt-3 text-lg leading-relaxed text-bg/85">{tejas.descripcion}</p>
                <span className="mt-6 inline-block font-mono text-sm font-semibold text-bg">{tejas.cta} →</span>
              </div>
            </div>
          </Link>
        </Reveal>
      </Section>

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
          <h2 className="text-h2 text-bg">¿Tenés un proyecto en mente?</h2>
          <Button href={ctaPresupuesto.href} variant="dark" className="shrink-0">
            {ctaPresupuesto.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
