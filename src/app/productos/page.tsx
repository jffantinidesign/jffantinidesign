import Link from "next/link";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { productosHub, celosias, ctaPresupuesto } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { GaleriaCarrusel, type FotoGaleria } from "@/components/GaleriaCarrusel";
import { JsonLd, webPageData, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: productosHub.meta.title,
  description: productosHub.meta.description,
  path: "/productos",
  image: productosHub.meta.ogImage,
  imageAlt: productosHub.meta.ogAlt,
});

export default function GaleriaVirtualPage() {
  const { hero, celosiasBloque, tejas } = productosHub;
  // Todas las fotos de todos los modelos, cada una con el link a su modelo.
  const fotos: FotoGaleria[] = celosias.modelos.items.flatMap((m) =>
    m.renders.map((r) => ({ ...r, modelo: { nombre: m.nombre, href: m.href } })),
  );

  return (
    <>
      <JsonLd
        data={webPageData({
          type: "CollectionPage",
          name: "Galería virtual de celosías y tejas cerámicas",
          description: productosHub.meta.description,
          path: "/productos",
        })}
      />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Productos", path: "/productos" },
        ])}
      />
      {/* Galería virtual — solo fotos: todos los renders de celosía, uno por
          vez a pantalla completa, en orden aleatorio y con autoplay. Cada foto
          lleva a la página de su modelo. */}
      <Section background="dark" full className="!py-0">
        <GaleriaCarrusel fotos={fotos}>
          <div className="container-app pointer-events-none relative z-10 pb-28 sm:pb-24">
            <h1 className="galeria-intro text-h1 text-bg">{hero.titulo}</h1>
            <p
              className="galeria-intro mt-3 max-w-md text-base leading-relaxed text-bg/85 sm:text-lg"
              style={{ animationDelay: "250ms" }}
            >
              {hero.subcopy}
            </p>
          </div>
        </GaleriaCarrusel>
      </Section>

      {/* Celosías — franja a sangre hacia la página general, con el texto del
          lado derecho (espejo de la franja de Tejas). */}
      <Section background="dark" full className="overflow-x-clip !py-0" aria-label={celosiasBloque.nombre}>
        <Reveal variant="right">
          <Link
            href={celosiasBloque.href}
            className="group relative block h-[62vh] min-h-[420px] max-h-[640px] overflow-hidden"
          >
            <Image
              src={celosiasBloque.img}
              quality={IMG_QUALITY}
              alt={celosiasBloque.imgLabel}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/75 via-black/35 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-end">
              <div className="max-w-xl p-8 text-right sm:p-12 lg:p-16">
                <h2 className="text-h1 text-bg">{celosiasBloque.nombre}</h2>
                <p className="mt-3 text-lg leading-relaxed text-bg/85">{celosiasBloque.descripcion}</p>
                <span className="mt-6 inline-block font-mono text-sm font-semibold text-bg">
                  {celosiasBloque.cta} →
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </Section>

      {/* Tejas — al final */}
      <Section background="surface" full className="!py-0" aria-label={tejas.nombre}>
        <Reveal variant="left">
          <Link href={tejas.href} className="group relative block h-[62vh] min-h-[420px] max-h-[640px] overflow-hidden">
            <Image
              src={tejas.img}
              quality={IMG_QUALITY}
              alt={tejas.imgLabel}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-xl p-8 sm:p-12 lg:p-16">
                <h2 className="text-h1 text-bg">{tejas.nombre}</h2>
                <p className="mt-3 text-lg leading-relaxed text-bg/85">{tejas.descripcion}</p>
                <span className="mt-6 inline-block font-mono text-sm font-semibold text-bg">{tejas.cta} →</span>
              </div>
            </div>
          </Link>
        </Reveal>
      </Section>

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
