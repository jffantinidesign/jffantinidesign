import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { home } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { HoverRevealLink } from "@/components/HoverRevealLink";

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { hero, lineas, trayectoria, pruebaSocial, ctaFinal } = home;

  return (
    <>
      {/* Hero editorial — split a sangre, panel derecho negro con isologotipo hueso */}
      <Section background="dark" full className="!py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Panel izquierdo: imagen + mensaje principal (minimal) */}
          <div className="relative isolate flex min-h-[70vh] items-end overflow-hidden lg:min-h-[85vh]">
            <Image
              src={hero.img}
              alt={hero.imgLabel}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="-z-10 object-cover"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />
            <div className="hero-write absolute left-8 top-8 z-10 w-40 sm:left-12 sm:top-12 sm:w-56">
              <Image
                src="/brand/sellos/Fantini-1955-hueso.svg"
                alt="Desde 1955"
                width={280}
                height={34}
                className="h-auto w-full"
              />
            </div>
            <Reveal className="relative z-10 p-8 sm:p-12">
              <h1 className="max-w-lg text-h1 uppercase leading-[1.05] text-bg">{hero.titulo}</h1>
              <Link
                href={hero.cta.href}
                className="mt-6 inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-bg/90 underline decoration-bg/40 underline-offset-4 transition-colors hover:text-bg hover:decoration-bg"
              >
                {hero.cta.label} →
              </Link>
            </Reveal>
          </div>

          {/* Panel derecho: fondo negro de marca + isologotipo completo (hueso) */}
          <div className="flex min-h-[40vh] items-center justify-center bg-dark p-10 lg:min-h-[85vh] lg:p-12">
            <Reveal variant="right" className="w-full max-w-2xl">
              <Image
                src="/brand/logo/Fantini-Isologotipo-hueso.svg"
                alt="Fantini — Materia y diseño"
                width={480}
                height={155}
                className="h-auto w-full"
                priority
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Dos líneas de producto */}
      <Section background="bg" aria-labelledby="lineas-titulo">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <Reveal>
            <h2 id="lineas-titulo" className="text-h2 text-text">
              {lineas.titulo}
            </h2>
            <p className="mt-3 max-w-xl text-lg text-text-muted">{lineas.subcopy}</p>
          </Reveal>
          {/* Conector visual con el hero: sellos del manual en negro (para fondo claro). */}
          <Reveal
            variant="right"
            className="flex shrink-0 items-center gap-4 rounded-full border border-border px-6 py-3"
          >
            <Image
              src="/brand/sellos/Fantini-1955-negro.svg"
              alt="Desde 1955"
              width={140}
              height={17}
              className="h-auto w-24 sm:w-28"
            />
            <Image
              src="/brand/sellos/Fantini-MateriaYDiseno-Icono-negro.svg"
              alt=""
              aria-hidden="true"
              width={48}
              height={22}
              className="h-4 w-auto opacity-80"
            />
            <Image
              src="/brand/sellos/Fantini-MateriaYDiseno-negro.svg"
              alt="Materia y diseño"
              width={180}
              height={17}
              className="h-auto w-28 sm:w-32"
            />
          </Reveal>
        </div>
      </Section>

      {/* Filas Celosías / Tejas — regla de composición del manual: el cuadrado
          como módulo, ~80% imagen / 20% texto, texto chico anclado a un
          margen. Celosías con el margen a la izquierda, Tejas a la derecha. */}
      {lineas.items.map((item, i) => {
        const marginOnLeft = i === 0;
        const mediaBlock = (
          <HoverRevealLink
            href={item.href!}
            aria-label={`Ver ${item.nombre.toLowerCase()}`}
            className={`group relative block min-h-[60vh] overflow-hidden bg-surface lg:col-span-4 lg:min-h-[75vh] ${
              marginOnLeft ? "lg:order-2" : "lg:order-1"
            }`}
          >
            {item.imgReposo && (
              <Image
                src={item.imgReposo}
                alt={item.imgLabel}
                fill
                sizes="(min-width: 1024px) 80vw, 100vw"
                className="object-cover"
              />
            )}
            {item.img ? (
              <Image
                src={item.img}
                alt={item.imgLabel}
                fill
                sizes="(min-width: 1024px) 80vw, 100vw"
                className={`object-cover transition-transform duration-700 ease-out ${
                  marginOnLeft
                    ? "translate-x-full group-hover:translate-x-0 group-[&.is-touched]:translate-x-0"
                    : "-translate-x-full group-hover:translate-x-0 group-[&.is-touched]:translate-x-0"
                }`}
              />
            ) : !item.imgReposo ? (
              <ImagePlaceholder ratio="4/3" label={item.imgLabel} rounded={false} className="h-full" />
            ) : null}
          </HoverRevealLink>
        );
        const textBlock = (
          <div
            className={`flex flex-col items-center justify-center bg-dark px-6 py-8 text-center lg:col-span-1 lg:px-4 lg:py-10 ${
              marginOnLeft ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <Reveal className="flex flex-col items-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-bg/70">
                {item.kicker}
              </p>
              <h3 className="mt-2 text-base font-semibold text-bg">{item.nombre}</h3>
              <p className="mt-1 text-xs leading-relaxed text-bg/70">{item.descripcion}</p>
              <Link
                href={item.href!}
                className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-widest text-bg/90 underline decoration-bg/40 underline-offset-4 transition-colors hover:text-bg hover:decoration-bg"
              >
                Ver {item.nombre.toLowerCase()} →
              </Link>
            </Reveal>
          </div>
        );
        return (
          <Section
            key={item.nombre}
            background={i % 2 === 0 ? "surface" : "bg"}
            aria-label={item.nombre}
            full
            className="!py-0"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {mediaBlock}
              {textBlock}
            </div>
          </Section>
        );
      })}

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
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <Image
                src="/brand/sellos/Fantini-1955-hueso.svg"
                alt="Desde 1955"
                width={280}
                height={34}
                className="mx-auto h-auto w-40 sm:w-48"
              />
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 font-display text-h1 font-normal italic leading-snug text-bg">
                “{trayectoria.frase}”
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Prueba social */}
      <Section background="surface" aria-labelledby="prueba-titulo">
        <div className="text-center">
          <Reveal>
            <h2 id="prueba-titulo" className="text-h2 text-text">
              {pruebaSocial.titulo}
            </h2>
            <p className="mt-4 text-lg font-semibold text-accent">{pruebaSocial.resumen}</p>
          </Reveal>
        </div>
        {pruebaSocial.reseñas.length === 0 ? (
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-text-muted">{pruebaSocial.pendiente}</p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pruebaSocial.reseñas.map((r, i) => (
              <Reveal key={r.autor} delay={i * 60}>
                <Card titulo={r.autor}>“{r.texto}”</Card>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      {/* CTA final */}
      <Section background="accent" aria-label="Contacto" full className="relative isolate overflow-hidden">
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
            <h2 className="text-h2 text-bg">{ctaFinal.titulo}</h2>
            <p className="mt-2 text-bg/85">{ctaFinal.subcopy}</p>
          </div>
          <Button href={ctaFinal.cta.href} variant="dark" className="shrink-0">
            {ctaFinal.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
