import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import { manual } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { ColocacionTejas } from "@/components/ColocacionTejas";
import { JsonLd, breadcrumbData } from "@/components/JsonLd";

type Descarga = (typeof manual.descargas)[number];

/** Enlace de descarga de un manual en PDF (mismo origen: `download` funciona). */
function LinkDescarga({ d, tone }: { d: Descarga; tone: "light" | "dark" }) {
  return (
    <a
      href={d.href}
      download
      className={`inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest underline underline-offset-4 transition-colors ${
        tone === "dark"
          ? "text-bg decoration-bg/40 hover:decoration-bg"
          : "text-accent decoration-accent/40 hover:text-accent-hover hover:decoration-accent"
      }`}
    >
      Descargar el manual completo (PDF) ↓
    </a>
  );
}

export const metadata: Metadata = pageMetadata({
  title: manual.meta.title,
  description: manual.meta.description,
  path: "/productos/manual-de-colocacion",
  image: manual.meta.ogImage,
  imageAlt: manual.meta.ogAlt,
});

export default function ManualColocacionPage() {
  const { hero, descargas, tejas, celosias, cta } = manual;
  const pdf = (id: string) => descargas.find((d) => d.id === id)!;

  return (
    <>
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Productos", path: "/productos" },
          { name: "Manual de colocación", path: "/productos/manual-de-colocacion" },
        ])}
      />

      {/* Hero de sección + accesos a cada parte */}
      <Section background="dark" full className="relative isolate overflow-hidden">
        <Image
          src="/brand/patterns/Fantini-Pattern-negativo.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-10"
        />
        <div className="container-app">
          <p className="font-mono text-sm font-semibold uppercase tracking-widest text-bg/80">{hero.kicker}</p>
          <h1 className="mt-4 text-h1 text-bg">{hero.titulo}</h1>
          <p className="mt-5 max-w-2xl text-lg text-bg/85">{hero.subcopy}</p>
          <nav aria-label="Secciones del manual" className="mt-8 flex flex-wrap gap-3">
            {[
              { href: "#tejas", label: tejas.kicker },
              { href: "#celosias", label: celosias.kicker },
              { href: "#descargas", label: "Manuales PDF" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full border border-bg/40 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-bg transition-colors hover:bg-bg/10"
              >
                {l.label} ↓
              </a>
            ))}
          </nav>
        </div>
      </Section>

      {/* Manuales completos para descargar */}
      <Section background="surface" id="descargas" aria-labelledby="descargas-titulo" className="scroll-mt-20 !py-12 sm:!py-16">
        <h2 id="descargas-titulo" className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">
          Manuales técnicos en PDF
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {descargas.map((d) => (
            <li key={d.id}>
              <a
                href={d.href}
                download
                className="group flex h-full flex-col justify-between gap-6 rounded-[var(--radius)] border border-border bg-bg p-6 transition-colors hover:border-accent sm:p-8"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-text/55">{d.meta}</p>
                  <h3 className="mt-3 text-h3 text-text">{d.titulo}</h3>
                  <p className="mt-2 text-text-muted">{d.descripcion}</p>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-accent">
                  Descargar PDF
                  <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">↓</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Tejas — selector madera / losa con capas numeradas y esquema */}
      <Section background="bg" id="tejas" aria-labelledby="tejas-titulo" className="scroll-mt-20">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">{tejas.kicker}</p>
        <h2 id="tejas-titulo" className="mt-3 text-h2 text-text">
          {tejas.titulo}
        </h2>
        <p className="mt-3 max-w-2xl text-text-muted">{tejas.intro}</p>
        <div className="mt-10">
          <ColocacionTejas sistemas={tejas.sistemas} />
        </div>

        {/* Teja Caribe — datos clave del manual oficial */}
        <div className="mt-16 border-t border-border pt-12">
          <h3 className="text-h3 text-text">{tejas.caribe.titulo}</h3>
          <dl className="mt-6 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
            {tejas.caribe.puntos.map((p) => (
              <div key={p.campo} className="flex flex-col gap-1 border-b border-border py-4 sm:flex-row sm:gap-6">
                <dt className="shrink-0 font-mono text-xs font-semibold uppercase tracking-widest text-text/60 sm:w-40 sm:pt-0.5">
                  {p.campo}
                </dt>
                <dd className="text-text">{p.valor}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <LinkDescarga d={pdf("tejas")} tone="light" />
          </div>
        </div>
      </Section>

      {/* Celosías — pasos generales (provisorios hasta tener los oficiales) */}
      <Section background="dark" id="celosias" aria-labelledby="celosias-titulo" className="bg-grid scroll-mt-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-surface">{celosias.kicker}</p>
            <h2 id="celosias-titulo" className="mt-3 text-h2 text-bg">
              {celosias.titulo}
            </h2>
            <p className="mt-3 max-w-xl text-bg/80">{celosias.intro}</p>
          </div>
          <Reveal variant="right" className="hidden lg:block">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius)] border border-white/10">
              <Image
                src={celosias.img}
                quality={IMG_QUALITY}
                alt={celosias.imgLabel}
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {celosias.pasos.map((paso, i) => (
            <li key={paso.titulo}>
              <Reveal delay={i * 60} className="h-full">
                <Card
                  titulo={paso.titulo}
                  tone="dark"
                  icon={
                    <span className="font-mono text-xs tracking-widest text-surface">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  }
                >
                  {paso.texto}
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-sm text-bg/60">{celosias.nota}</p>
        <div className="mt-6">
          <LinkDescarga d={pdf("celosias")} tone="dark" />
        </div>
      </Section>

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
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button href={cta.cta.href} variant="dark">
              {cta.cta.label}
            </Button>
            <a
              href={whatsappLink("Hola Tejas Fantini, tengo una consulta sobre la colocación.")}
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
