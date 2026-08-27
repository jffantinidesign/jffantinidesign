import Link from "next/link";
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
      <Section background="surface" aria-labelledby="lineas-titulo">
        <Reveal>
          <h2 id="lineas-titulo" className="text-h2 text-text">
            {lineas.titulo}
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {lineas.items.map((item) => (
            <Reveal key={item.nombre}>
              <Link
                href={item.href!}
                className="group block rounded-[var(--radius)] border border-border bg-bg p-4 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative">
                  <ImagePlaceholder ratio="16/9" label={item.imgLabel} />
                  {item.nombre === "Celosías" && (
                    <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                      Nuevo
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-h3 text-text">{item.nombre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.descripcion}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-accent">
                  Ver {item.nombre.toLowerCase()} →
                </span>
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
      <Section background="dark" aria-label="Trayectoria">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr]">
          <p className="text-[5rem] font-semibold leading-none text-white sm:text-[7rem]">
            {trayectoria.dato}
            <span className="ml-2 align-top text-2xl text-white/70">{trayectoria.unidad}</span>
          </p>
          <p className="text-h3 font-normal leading-relaxed text-white/85">“{trayectoria.frase}”</p>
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
