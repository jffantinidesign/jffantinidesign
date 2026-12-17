import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IMG_QUALITY } from "@/lib/images";
import { tejas, getModeloTeja, ctaPresupuesto } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SplitStory } from "@/components/SplitStory";
import { FichaTecnica } from "@/components/FichaTecnica";
import { AgregarAlPedido } from "@/components/pedido/AgregarAlPedido";
import { RenderGallery } from "@/components/RenderGallery";
import { JsonLd, productData, breadcrumbData } from "@/components/JsonLd";

type Props = { params: Promise<{ modelo: string }> };

// Solo existen Colonial y Caribe; cualquier otro slug da 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return tejas.modelos.items.map((m) => ({ modelo: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const modelo = getModeloTeja((await params).modelo);
  if (!modelo) return {};
  return pageMetadata({
    title: `Teja cerámica ${modelo.nombre} · Ficha técnica`,
    description: modelo.metaDescripcion,
    path: modelo.href,
    image: `/og/teja-${modelo.slug}.jpg`,
    imageAlt: modelo.fotos[0].alt,
  });
}

export default async function ModeloTejaPage({ params }: Props) {
  const modelo = getModeloTeja((await params).modelo);
  if (!modelo) notFound();

  const otro = tejas.modelos.items.find((m) => m.slug !== modelo.slug);
  const [principal, ...restoFotos] = modelo.fotos;

  return (
    <>
      <JsonLd
        data={productData({
          name: `Teja cerámica ${modelo.nombre}`,
          description: modelo.descripcion,
          url: `${SITE_URL}${modelo.href}`,
          images: [modelo.img, ...modelo.fotos.map((f) => f.src)],
          category: "Tejas cerámicas",
          color: "Natural, negro",
          sku: `teja-${modelo.slug}`,
        })}
      />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Productos", path: "/productos" },
          { name: "Tejas", path: "/productos/tejas" },
          { name: `Teja ${modelo.nombre}`, path: modelo.href },
        ])}
      />

      {/* Hero — foto del techo a sangre, texto anclado abajo a la izquierda.
          En mobile la foto va arriba (4:3) y el texto debajo. */}
      <Section background="dark" full className="!py-0">
        <div className="relative isolate flex flex-col overflow-hidden sm:min-h-[80vh] sm:justify-end">
          <div className="relative aspect-[4/3] sm:absolute sm:inset-0 sm:-z-20 sm:aspect-auto">
            <Image
              src={principal.src}
              quality={IMG_QUALITY}
              alt={principal.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(to_top,rgb(0_0_0/0.8),rgb(0_0_0/0.4)_55%,transparent),linear-gradient(to_right,rgb(0_0_0/0.45),transparent_65%)] sm:block"
          />
          <div className="container-app py-8 sm:pt-0 sm:pb-14">
            <Reveal>
              <Link
                href="/productos/tejas"
                className="font-mono text-xs font-semibold uppercase tracking-widest text-bg/70 hover:text-bg"
              >
                ← Tejas
              </Link>
              <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-bg/70">Teja cerámica</p>
              <h1 className="mt-2 text-h1 uppercase text-bg">{modelo.nombre}</h1>
              <p className="mt-3 max-w-md text-bg/80">{modelo.descripcion}</p>
              <div className="mt-8">
                <Button href={ctaPresupuesto.href}>{ctaPresupuesto.label}</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Sobre el modelo — foto de producto de la pieza (fondo negro propio). */}
      <SplitStory
        id="modelo-titulo"
        eyebrow={`Teja ${modelo.nombre}`}
        titulo="Sobre el modelo"
        parrafos={modelo.parrafos}
        img={modelo.img}
        imgLabel={modelo.imgLabel}
        reverse
        background="bg"
        mediaFit="contain"
      />

      {/* Ficha técnica — fondo cuadriculado (sección técnica) */}
      <FichaTecnica
        id="ficha-titulo"
        titulo={`Ficha técnica · Teja ${modelo.nombre}`}
        items={modelo.ficha}
        enlace={{ label: "Ver manual de colocación →", href: "/productos/manual-de-colocacion#tejas" }}
        descarga={modelo.manualPdf ? { label: "Descargar manual de instalación (PDF) ↓", href: modelo.manualPdf } : undefined}
      />

      {/* Calculadora de pedido: m² → pallets → lista de pedido / WhatsApp. */}
      <AgregarAlPedido tipo="teja" slug={modelo.slug} nombre={modelo.nombre} href={modelo.href} img={modelo.img} datos={modelo.pedido} />

      {/* Galería — solo si hay más fotos además de la del hero. */}
      {restoFotos.length > 0 && (
        <>
          <Section background="bg" aria-labelledby="galeria-titulo" className="!pb-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">Aplicaciones</p>
            <h2 id="galeria-titulo" className="mt-2 text-h2 text-text">
              Galería
            </h2>
          </Section>
          <div className="bg-bg">
            <RenderGallery images={restoFotos} />
          </div>
        </>
      )}

      {/* El otro modelo */}
      {otro && (
        <Section background="surface" aria-labelledby="otro-titulo">
          <Link href={otro.href} className="group grid grid-cols-1 items-center gap-8 sm:grid-cols-[minmax(0,280px)_1fr]">
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius)] bg-pieza">
              <Image
                src={otro.img}
                quality={IMG_QUALITY}
                alt={otro.imgLabel}
                fill
                sizes="280px"
                className="object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">Otro modelo</p>
              <h2 id="otro-titulo" className="mt-2 text-h2 text-text">
                Teja {otro.nombre}
              </h2>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-text/55">{otro.resumen}</p>
              <p className="mt-3 max-w-md text-text-muted">{otro.descripcion}</p>
              <span className="mt-4 inline-block font-mono text-sm font-semibold text-accent">Ver Teja {otro.nombre} →</span>
            </div>
          </Link>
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
          <div>
            <h2 className="text-h2 text-bg">¿Cuántas tejas {modelo.nombre} necesitás?</h2>
            <p className="mt-2 text-bg/85">Contanos tu proyecto y te pasamos un presupuesto.</p>
          </div>
          <Button href={ctaPresupuesto.href} variant="dark" className="shrink-0">
            {ctaPresupuesto.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
