import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { home } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { HoverRevealLink } from "@/components/HoverRevealLink";
import { HeroSlideshow } from "@/components/HeroSlideshow";

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { hero, lineas, trayectoria, conceptos, ctaFinal } = home;

  return (
    <>
      {/* Hero — slideshow de 3 imágenes a pantalla completa; texto chico anclado
          al margen inferior izquierdo (regla 80/20 del manual). */}
      <Section background="dark" full className="!py-0">
        <HeroSlideshow images={hero.imagenes}>
          <div className="hero-write absolute left-8 top-8 z-10 w-40 sm:left-12 sm:top-12 sm:w-56">
            <Image
              src="/brand/sellos/Fantini-1955-hueso.svg"
              alt="Desde 1955"
              width={280}
              height={34}
              className="h-auto w-full"
            />
          </div>
          <Reveal className="relative z-10 p-8 pb-20 sm:p-12">
            <h1 className="max-w-lg text-h1 uppercase leading-[1.05] text-bg">{hero.titulo}</h1>
            <Link
              href={hero.cta.href}
              className="mt-6 inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-bg/90 underline decoration-bg/40 underline-offset-4 transition-colors hover:text-bg hover:decoration-bg"
            >
              {hero.cta.label} →
            </Link>
          </Reveal>
        </HeroSlideshow>
      </Section>

      {/* Dos líneas de producto */}
      <Section background="bg" aria-labelledby="lineas-titulo" className="overflow-x-clip">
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

      {/* Conceptos que valoramos — extractos escritos que alternan de margen
          (izquierda / derecha) sobre fondo hueso con un render muy tenue, para
          alternar con la banda oscura de trayectoria. */}
      <Section background="bg" full aria-label={conceptos.titulo} className="relative isolate overflow-hidden">
        <Image
          src={conceptos.img}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-[0.12] grayscale-[30%]"
        />
        <div className="container-app py-6 sm:py-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted sm:text-sm">
            {conceptos.titulo}
          </p>
          <ul className="mt-14 space-y-20 sm:mt-20 sm:space-y-32">
            {conceptos.items.map((item, i) => {
              const derecha = i % 2 === 1;
              return (
                <li key={item.titulo}>
                  <Reveal
                    variant={derecha ? "right" : "left"}
                    className={`reveal-slow max-w-xl ${derecha ? "ml-auto text-right" : ""}`}
                  >
                    <h3 className="text-h2 text-text">{item.titulo}</h3>
                    <p className="mt-4 font-display text-lg font-normal italic leading-relaxed text-text-muted sm:text-xl">
                      {item.descripcion}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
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
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-bg/70">{ctaFinal.rating}</p>
          </div>
          <Button href={ctaFinal.cta.href} variant="dark" className="shrink-0">
            {ctaFinal.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
