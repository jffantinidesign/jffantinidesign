import type { Metadata } from "next";
import Image from "next/image";
import { nosotros } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { JsonLd, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: nosotros.meta.title,
  description: nosotros.meta.description,
  alternates: { canonical: "/nosotros" },
};

export default function NosotrosPage() {
  const { hero, manifiesto, materiaYDiseno, mirada, hitos, cta } = nosotros;

  return (
    <>
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Nosotros", path: "/nosotros" },
        ])}
      />

      {/* Hero de sección — foto de teja de fondo con overlay y texto claro */}
      <Section background="dark" full className="relative isolate overflow-hidden">
        <Image
          src={hero.img}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-dark/90 via-dark/70 to-dark/40" />
        <div className="container-app">
          <p className="font-mono text-sm font-semibold uppercase tracking-widest text-bg/80">{hero.kicker}</p>
          <h1 className="mt-4 text-h1 text-bg">{hero.titulo}</h1>
          <p className="mt-5 max-w-2xl text-lg text-bg/85">{hero.subcopy}</p>
        </div>
      </Section>

      {/* Manifiesto / historia — split editorial a sangre: la foto histórica
          ocupa media pantalla; del otro lado, la cita anclada arriba (mismo eje
          que el borde superior de la foto) y la historia abajo (mismo eje que
          la base), con el vacío en el medio. */}
      <Section background="bg" full className="!py-0" aria-label="Nuestra historia">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <Reveal variant="left" className="relative aspect-[3/4] lg:aspect-auto lg:min-h-[92vh]">
            {manifiesto.img ? (
              <Image
                src={manifiesto.img}
                alt={manifiesto.imgLabel}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <ImagePlaceholder ratio="3/4" label={manifiesto.imgLabel} rounded={false} className="h-full" />
            )}
          </Reveal>

          <div className="flex flex-col justify-between gap-14 px-6 py-14 sm:px-12 lg:px-16 lg:py-20 xl:px-24">
            <Reveal>
              <Image
                src="/brand/sellos/Fantini-1955-negro.svg"
                alt="Desde 1955"
                width={180}
                height={22}
                className="h-auto w-32 sm:w-40"
              />
              <blockquote className="mt-10 max-w-xl text-h2 font-normal leading-snug text-text">
                “{manifiesto.cita}”
              </blockquote>
            </Reveal>

            <Reveal delay={150} className="max-w-lg">
              <div className="h-px w-16 bg-text/30" aria-hidden="true" />
              <div className="mt-8 space-y-5">
                {manifiesto.parrafos.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-text-muted sm:text-lg">
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-10 font-mono text-xs uppercase tracking-widest text-text/50">
                {manifiesto.imgCaption}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Materia y Diseño — posicionamiento hacia arquitectos y diseñadores de interiores */}
      <Section background="dark" aria-labelledby="materia-titulo" full className="relative isolate overflow-hidden">
        <Image
          src="/brand/patterns/Fantini-Pattern-negativo.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-10"
        />
        <div className="container-app grid grid-cols-1 items-start gap-10 lg:grid-cols-[auto_1fr]">
          <Image
            src="/brand/logo/Fantini-Isotipo-hueso.svg"
            alt=""
            aria-hidden="true"
            width={96}
            height={96}
            className="h-16 w-16 opacity-90 lg:h-20 lg:w-20"
          />
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-surface">
              {materiaYDiseno.kicker}
            </p>
            <h2 id="materia-titulo" className="mt-3 text-h2 text-bg">
              {materiaYDiseno.titulo}
            </h2>
            <div className="mt-6 max-w-2xl space-y-4">
              {materiaYDiseno.parrafos.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-bg/80">
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-6 text-xs text-bg/50">{materiaYDiseno.pendiente}</p>
          </div>
        </div>
      </Section>

      {/* Nuestra mirada — por qué materia y diseño (bajada de la presentación).
          Fondo oscuro con la grilla del manual y tarjetas translúcidas. */}
      <Section background="dark" aria-labelledby="mirada-titulo" className="overflow-x-clip">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-bg/70">
              {mirada.kicker}
            </p>
            <h2 id="mirada-titulo" className="mt-3 text-h2 text-bg">
              {mirada.titulo}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-bg/80">{mirada.intro}</p>
          </div>
          <Reveal variant="right">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius)] border border-border">
              <Image
                src={mirada.img}
                alt={mirada.imgLabel}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Hitos — solo si hay datos reales (§5.3). */}
      {hitos.items.length > 0 && (
        <Section background="surface" aria-labelledby="hitos-titulo">
          <h2 id="hitos-titulo" className="text-h2 text-text">
            {hitos.titulo}
          </h2>
          <ul className="mt-8 space-y-4">
            {hitos.items.map((h) => (
              <li key={h.año} className="flex gap-4">
                <span className="text-h3 font-semibold text-accent">{h.año}</span>
                <span className="text-text-muted">{h.texto}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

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
          <h2 className="text-h2 text-bg">{cta.titulo}</h2>
          <Button href={cta.cta.href} variant="dark" className="shrink-0">
            {cta.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
