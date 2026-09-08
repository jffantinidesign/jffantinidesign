import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { productosHub, ctaPresupuesto } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export const metadata: Metadata = {
  title: productosHub.meta.title,
  description: productosHub.meta.description,
  alternates: { canonical: "/productos" },
};

export default function ProductosPage() {
  const { hero, bloques } = productosHub;

  return (
    <>
      <Section background="dark" full className="relative isolate overflow-hidden">
        <Image
          src="/brand/patterns/Fantini-Pattern-negativo.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-20"
        />
        <div className="container-app">
          <p className="font-mono text-sm font-semibold uppercase tracking-widest text-surface">{hero.kicker}</p>
          <h1 className="mt-4 text-h1 text-bg">{hero.titulo}</h1>
          <p className="mt-5 max-w-2xl text-lg text-bg/75">{hero.subcopy}</p>
        </div>
      </Section>

      {bloques.map((b, i) => (
        <Section
          key={b.nombre}
          background={i % 2 === 0 ? "bg" : "surface"}
          full
          className="!py-0"
          aria-label={b.nombre}
        >
          <Reveal variant={i % 2 === 0 ? "left" : "right"}>
            <Link
              href={b.href}
              className="group relative block h-[62vh] min-h-[420px] max-h-[640px] overflow-hidden"
            >
              {b.img ? (
                <Image
                  src={b.img}
                  alt={b.imgLabel}
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <ImagePlaceholder ratio="16/9" label={b.imgLabel} rounded={false} className="h-full" />
              )}
              <div
                className={`pointer-events-none absolute inset-0 ${
                  i % 2 === 0 ? "bg-gradient-to-r" : "bg-gradient-to-l"
                } from-black/75 via-black/35 to-transparent`}
              />
              <div className={`absolute inset-0 flex items-center ${i % 2 === 0 ? "" : "justify-end"}`}>
                <div className="max-w-xl p-8 sm:p-12 lg:p-16">
                  {b.nuevo && (
                    <span className="mb-4 inline-block rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-bg">
                      Nuevo
                    </span>
                  )}
                  <h2 className="text-h1 text-bg">{b.nombre}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-bg/85">{b.descripcion}</p>
                  <span className="mt-6 inline-block font-mono text-sm font-semibold text-bg">{b.cta} →</span>
                </div>
              </div>
            </Link>
          </Reveal>
        </Section>
      ))}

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
