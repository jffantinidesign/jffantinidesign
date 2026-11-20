import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import { celosias } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { CollectionGrid } from "@/components/CollectionGrid";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { UsosGallery } from "@/components/UsosGallery";
import { SplitStory } from "@/components/SplitStory";
import { JsonLd, itemListData, webPageData, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: celosias.meta.title,
  description: celosias.meta.description,
  path: "/productos/celosias",
  image: celosias.meta.ogImage,
  imageAlt: celosias.meta.ogAlt,
});

export default function CelosiasPage() {
  const { hero, queEs, modelos, estetica, usos, cta } = celosias;

  return (
    <>
      <JsonLd
        data={webPageData({
          type: "CollectionPage",
          name: "Celosías cerámicas",
          description: celosias.meta.description,
          path: "/productos/celosias",
        })}
      />
      <JsonLd data={itemListData(celosias.modelos.items.map((m) => ({ name: `Celosía cerámica ${m.nombre}`, path: m.href })))} />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Productos", path: "/productos" },
          { name: "Celosías", path: "/productos/celosias" },
        ])}
      />

      {/* Hero — renders a pantalla completa (uno por modelo, con fundido);
          título, frase y CTA anclados abajo a la izquierda. */}
      <Section background="dark" full className="!py-0">
        <HeroSlideshow images={hero.imagenes}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/15 to-transparent"
          />
          <div className="container-app relative z-10 pb-20 sm:pb-24">
            <h1 className="galeria-intro text-h1 text-bg">{hero.titulo}</h1>
            <p
              className="galeria-intro mt-5 max-w-xl text-base leading-relaxed text-bg/85 sm:text-lg"
              style={{ animationDelay: "200ms" }}
            >
              {hero.subcopy}
            </p>
            <div className="galeria-intro mt-8" style={{ animationDelay: "400ms" }}>
              <Button href={hero.cta.href}>{hero.cta.label}</Button>
            </div>
          </div>
        </HeroSlideshow>
      </Section>

      {/* Modelos disponibles — los íconos de cada modelo flotan sobre el fondo
          oscuro (sin recuadros) y llevan a la página de cada modelo */}
      <Section background="dark" aria-labelledby="modelos-titulo" id="modelos">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="modelos-titulo" className="text-h2 text-bg">
              {modelos.titulo}
            </h2>
            <p className="mt-2 max-w-2xl text-bg/70">{modelos.subcopy}</p>
          </div>
        </div>
        <div className="mt-10">
          <CollectionGrid items={modelos.items} ratio="1/1" columns={5} fit="contain" tone="dark" />
        </div>
      </Section>

      {/* Qué es */}
      <SplitStory
        id="quees-titulo"
        eyebrow={hero.kicker}
        titulo={queEs.titulo}
        parrafos={queEs.parrafos}
        img={queEs.img}
        imgLabel={queEs.imgLabel}
        reverse
        background="bg"
      />

      {/* La estética es la función (antes en Nosotros) — en el lugar de la
          vieja comparativa: texto a un lado y render al otro, fondo oscuro. */}
      <Section background="dark" aria-labelledby="estetica-titulo" className="overflow-x-clip">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-bg/70">{estetica.kicker}</p>
            <h2 id="estetica-titulo" className="mt-3 text-h2 text-bg">
              {estetica.titulo}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-bg/80 sm:text-lg">{estetica.intro}</p>
          </div>
          <Reveal variant="right">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius)] border border-white/10">
              <Image
                src={estetica.img}
                quality={IMG_QUALITY}
                alt={estetica.imgLabel}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Usos */}
      <Section background="bg" aria-labelledby="usos-titulo">
        <h2 id="usos-titulo" className="text-h2 text-text">
          {usos.titulo}
        </h2>
        <div className="mt-8">
          <UsosGallery categorias={usos.categorias} />
        </div>
      </Section>

      {/* CTA fuerte */}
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
          <Button href={cta.cta.href} variant="dark" className="shrink-0">
            {cta.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
