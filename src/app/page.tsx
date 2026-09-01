import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { home } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { CollectionGrid } from "@/components/CollectionGrid";

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { hero, lineas, porque, trayectoria, pruebaSocial, ctaFinal } = home;

  return (
    <>
      {/* Hero editorial */}
      <Section background="bg" className="!pt-12 sm:!pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              {hero.kicker}
            </p>
            <h1 className="mt-4 text-h1 text-text">{hero.titulo}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">{hero.subcopy}</p>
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

      {/* Dos líneas de producto */}
      <Section background="surface" aria-labelledby="lineas-titulo" full>
        <div className="container-app">
          <Reveal>
            <h2 id="lineas-titulo" className="text-h2 text-text">
              {lineas.titulo}
            </h2>
          </Reveal>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2">
          {lineas.items.map((item, i) => (
            <Reveal key={item.nombre}>
              <Link
                href={item.href!}
                className="group relative block aspect-[4/5] overflow-hidden bg-surface"
              >
                {item.imgReposo && (
                  <Image
                    src={item.imgReposo}
                    alt={item.imgLabel}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                )}
                {item.img ? (
                  <Image
                    src={item.img}
                    alt={item.imgLabel}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className={`object-cover transition-transform duration-700 ease-out ${
                      i === 0
                        ? "-translate-x-full group-hover:translate-x-0"
                        : "translate-x-full group-hover:translate-x-0"
                    }`}
                  />
                ) : !item.imgReposo ? (
                  <ImagePlaceholder ratio="4/3" label={item.imgLabel} rounded={false} className="h-full" />
                ) : null}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-h3 text-white">{item.nombre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{item.descripcion}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-white">
                    Ver {item.nombre.toLowerCase()} →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Por qué Fantini */}
      <Section background="bg" aria-labelledby="porque-titulo">
        <Reveal>
          <h2 id="porque-titulo" className="text-h2 text-text">
            {porque.titulo}
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {porque.items.map((item, i) => (
            <Reveal key={item.titulo} delay={i * 60}>
              <Card titulo={item.titulo}>{item.descripcion}</Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Pull-quote + banda 60 años */}
      <Section background="dark" aria-label="Trayectoria" full className="relative isolate overflow-hidden">
        {trayectoria.img && (
          <div
            aria-hidden="true"
            role="img"
            aria-label={trayectoria.imgLabel}
            className="absolute inset-0 -z-20 bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url(${trayectoria.img})` }}
          />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dark/80" />
        <div className="container-app">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-display text-2xl font-semibold text-accent sm:text-3xl">
                {trayectoria.dato} <span className="text-white/70">{trayectoria.unidad}</span>
              </p>
              <p className="mt-6 font-display text-h1 font-normal italic leading-snug text-white">
                “{trayectoria.frase}”
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Prueba social */}
      <Section background="surface" aria-labelledby="prueba-titulo">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 id="prueba-titulo" className="text-h2 text-text">
              {pruebaSocial.titulo}
            </h2>
            <p className="mt-4 text-lg font-semibold text-accent">{pruebaSocial.resumen}</p>
          </Reveal>
          {pruebaSocial.reseñas.length === 0 ? (
            <p className="mt-6 text-sm text-text-muted">{pruebaSocial.pendiente}</p>
          ) : (
            <CollectionGrid items={[]} />
          )}
        </div>
      </Section>

      {/* CTA final */}
      <Section background="accent" aria-label="Contacto">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-h2 text-white">{ctaFinal.titulo}</h2>
            <p className="mt-2 text-white/85">{ctaFinal.subcopy}</p>
          </div>
          <Button href={ctaFinal.cta.href} variant="dark" className="shrink-0">
            {ctaFinal.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
