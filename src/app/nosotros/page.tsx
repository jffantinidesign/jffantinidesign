import type { Metadata } from "next";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import { nosotros } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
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
  const { hero, manifiesto, hitos, cta } = nosotros;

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
          quality={IMG_QUALITY}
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
                quality={IMG_QUALITY}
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
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button href={cta.cta.href} variant="dark">
              {cta.cta.label}
            </Button>
            <a
              href={whatsappLink("Hola Tejas Fantini, quería hacerles una consulta.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-bg/60 px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wide text-bg transition-colors duration-200 hover:bg-bg/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg"
            >
              Escribinos por WhatsApp
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
