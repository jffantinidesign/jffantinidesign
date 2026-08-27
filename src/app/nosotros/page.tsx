import type { Metadata } from "next";
import { nosotros } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { JsonLd, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: nosotros.meta.title,
  description: nosotros.meta.description,
  alternates: { canonical: "/nosotros" },
};

export default function NosotrosPage() {
  const { hero, manifiesto, hitos, valores, cta } = nosotros;

  return (
    <>
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Nosotros", path: "/nosotros" },
        ])}
      />

      {/* Hero de sección */}
      <Section background="surface">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">{hero.kicker}</p>
        <h1 className="mt-4 text-h1 text-text">{hero.titulo}</h1>
        <p className="mt-5 max-w-2xl text-lg text-text-muted">{hero.subcopy}</p>
      </Section>

      {/* Manifiesto / historia */}
      <Section background="bg">
        <Reveal>
          <blockquote className="mx-auto max-w-3xl text-center text-h2 font-normal leading-snug text-text">
            “{manifiesto.cita}”
          </blockquote>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            {manifiesto.parrafos.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-text-muted">
                {p}
              </p>
            ))}
          </div>
          <Reveal>
            <ImagePlaceholder ratio="4/3" label={manifiesto.imgLabel} />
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

      {/* Valores */}
      <Section background={hitos.items.length > 0 ? "bg" : "surface"} aria-labelledby="valores-titulo">
        <h2 id="valores-titulo" className="text-h2 text-text">
          {valores.titulo}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {valores.items.map((item, i) => (
            <Reveal key={item.titulo} delay={i * 60}>
              <Card titulo={item.titulo}>{item.descripcion}</Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="accent">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="text-h2 text-white">{cta.titulo}</h2>
          <Button href={cta.cta.href} variant="dark" className="shrink-0">
            {cta.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
