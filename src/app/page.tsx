import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { home } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { HoverRevealLink } from "@/components/HoverRevealLink";
import { HeroSlideshow } from "@/components/HeroSlideshow";

export const metadata: Metadata = pageMetadata({
  title: home.meta.title,
  description: home.meta.description,
  path: "/",
  image: home.meta.ogImage,
  imageAlt: home.meta.ogAlt,
  absoluteTitle: true,
});

export default function HomePage() {
  const { hero, lineas, trayectoria, conceptos, ctaFinal } = home;
  // El fondo fijo (bg-fixed) va por CSS, así que se pide la versión optimizada
  // de next/image (AVIF/WebP, calidad IMG_QUALITY) en lugar del JPEG master.
  const trayectoriaBg = trayectoria.img
    ? getImageProps({ src: trayectoria.img, alt: "", width: 1920, height: 1080, quality: IMG_QUALITY }).props.src
    : null;

  return (
    <>
      {/* Hero — slideshow de 3 imágenes a pantalla completa; texto chico anclado
          al margen inferior izquierdo (regla 80/20 del manual). */}
      <Section background="dark" full className="!py-0">
        <HeroSlideshow images={hero.imagenes}>
          {/* Sellos de marca en una fila, como en la banda de "Dos líneas":
              "Desde 1955" se escribe, aparece el ícono y se despliega
              "Materia y diseño" (salió del logo del header, donde no se leía). */}
          <div className="absolute left-8 top-8 z-10 flex items-center gap-2.5 sm:left-12 sm:top-12 sm:gap-4">
            <Image
              src="/brand/sellos/Fantini-1955-hueso.svg"
              alt="Desde 1955"
              width={280}
              height={34}
              className="hero-write h-auto w-32 sm:w-56"
            />
            <Image
              src="/brand/sellos/Fantini-MateriaYDiseno-Icono-hueso.svg"
              alt=""
              aria-hidden="true"
              width={48}
              height={22}
              className="hero-mark-icon h-3 w-auto opacity-90 sm:h-5"
            />
            <Image
              src="/brand/sellos/Fantini-MateriaYDiseno-hueso.svg"
              alt="Materia y diseño"
              width={360}
              height={33}
              className="hero-mark-text h-auto w-32 sm:w-56"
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

      {/* Filas Celosías / Tejas — ~2/3 imagen y 1/3 texto grande sobre fondo
          oscuro (antes 80/20 con texto chico: quedaba mucho negro vacío).
          Celosías con el texto a la izquierda, Tejas a la derecha. */}
      {lineas.items.map((item, i) => {
        const marginOnLeft = i === 0;
        const mediaBlock = (
          <HoverRevealLink
            href={item.href!}
            aria-label={`Ver ${item.nombre.toLowerCase()}`}
            className={`group relative block min-h-[60vh] overflow-hidden bg-surface lg:col-span-2 lg:min-h-[75vh] ${
              marginOnLeft ? "lg:order-2" : "lg:order-1"
            }`}
          >
            {item.imgReposo && (
              <Image
                src={item.imgReposo}
                quality={IMG_QUALITY}
                alt={item.imgLabel}
                fill
                sizes="(min-width: 1024px) 67vw, 100vw"
                className="object-cover"
              />
            )}
            {item.img ? (
              <Image
                src={item.img}
                quality={IMG_QUALITY}
                alt={item.imgLabel}
                fill
                sizes="(min-width: 1024px) 67vw, 100vw"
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
            className={`flex flex-col justify-center bg-dark px-8 py-14 sm:px-12 lg:col-span-1 lg:px-12 lg:py-16 xl:px-16 ${
              marginOnLeft ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <Reveal className="flex flex-col items-start">
              <h3 className="text-h1 leading-none text-bg">{item.nombre}</h3>
              <p className="mt-6 max-w-sm font-display text-xl italic leading-snug text-bg/85 sm:text-2xl">
                {item.descripcion}
              </p>
              <Link
                href={item.href!}
                className="mt-8 inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-bg underline decoration-bg/40 underline-offset-4 transition-colors hover:decoration-bg"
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
            <div className="grid grid-cols-1 lg:grid-cols-3">
              {mediaBlock}
              {textBlock}
            </div>
          </Section>
        );
      })}

      {/* Pull-quote "Desde 1955" sobre un render de celosía fijo al scrollear */}
      <Section background="dark" aria-label="Trayectoria" full className="relative isolate overflow-hidden">
        {trayectoriaBg && (
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url(${trayectoriaBg})` }}
          />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dark/70" />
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

      {/* Conceptos que valoramos — extractos que alternan de margen
          (izquierda / derecha) sobre un render a la vista, con un velo oscuro
          para leer el texto (antes: render casi tapado por un velo blanco). */}
      <Section background="dark" full aria-label={conceptos.titulo} className="relative isolate overflow-hidden">
        <Image
          src={conceptos.img}
          quality={IMG_QUALITY}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dark/60" />
        <div className="container-app py-6 [text-shadow:0_1px_12px_rgb(0_0_0/0.55)] sm:py-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-bg/75 sm:text-sm">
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
                    <h3 className="text-h2 text-bg">{item.titulo}</h3>
                    <p className="mt-4 font-display text-lg font-normal italic leading-relaxed text-bg/85 sm:text-xl">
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
