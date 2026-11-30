import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import Link from "next/link";
import { notFound } from "next/navigation";
import { celosias, getModelo, ctaPresupuesto } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SplitStory } from "@/components/SplitStory";
import { FichaTecnica } from "@/components/FichaTecnica";
import { AgregarAlPedido } from "@/components/pedido/AgregarAlPedido";
import { RenderGallery } from "@/components/RenderGallery";
import { CollectionGrid } from "@/components/CollectionGrid";
import { JsonLd, productData, breadcrumbData } from "@/components/JsonLd";

type Props = { params: Promise<{ modelo: string }> };

// Solo los 5 modelos existen; cualquier otro slug da 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return celosias.modelos.items.map((m) => ({ modelo: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const modelo = getModelo((await params).modelo);
  if (!modelo) return {};
  return pageMetadata({
    title: `Celosía cerámica ${modelo.nombre} · Ficha técnica`,
    description: `Celosía cerámica ${modelo.nombre}: ${modelo.descripcion} Mirala aplicada y consultá su ficha técnica.`,
    path: modelo.href,
    image: `/og/celosia-${modelo.slug}.jpg`,
    imageAlt: modelo.renders[0]?.alt ?? `Celosía cerámica ${modelo.nombre}`,
  });
}

export default async function ModeloPage({ params }: Props) {
  const modelo = getModelo((await params).modelo);
  if (!modelo) notFound();

  const otros = celosias.modelos.items.filter((m) => m.slug !== modelo.slug);
  // El primer render es el hero; la galería muestra el resto (si hay).
  const [principal, ...restoRenders] = modelo.renders;
  const galeria = restoRenders.length > 0 ? restoRenders : modelo.renders;

  return (
    <>
      <JsonLd
        data={productData({
          name: `Celosía cerámica ${modelo.nombre}`,
          description: modelo.descripcion,
          url: `${SITE_URL}${modelo.href}`,
          images: [modelo.img, ...modelo.renders.slice(0, 3).map((r) => r.src)],
          category: "Celosías cerámicas",
          sku: `celosia-${modelo.slug}`,
        })}
      />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Productos", path: "/productos" },
          { name: "Celosías", path: "/productos/celosias" },
          { name: modelo.nombre, path: modelo.href },
        ])}
      />

      {/* Hero — render grande a sangre; nombre e ícono chicos en el margen.
          En mobile el render va arriba (4:3, sin recortarlo a vertical) y el
          texto debajo; desde sm el texto se superpone al render. */}
      <Section background="dark" full className="!py-0">
        <div className="relative isolate flex flex-col overflow-hidden sm:min-h-[80vh] sm:justify-end">
          <div className="relative aspect-[4/3] sm:absolute sm:inset-0 sm:-z-20 sm:aspect-auto">
            <Image
              src={principal?.src ?? modelo.img}
              quality={IMG_QUALITY}
              alt={principal?.alt ?? modelo.imgLabel}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 hidden bg-gradient-to-t from-black/75 via-black/10 to-transparent sm:block"
          />
          <div className="container-app flex items-end justify-between gap-6 py-8 sm:pt-0 sm:pb-14">
            <Reveal>
              <Link
                href="/productos"
                className="font-mono text-xs font-semibold uppercase tracking-widest text-bg/70 hover:text-bg"
              >
                ← Galería virtual
              </Link>
              <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-bg/70">
                Celosía cerámica
              </p>
              <h1 className="mt-2 text-h1 uppercase text-bg">{modelo.nombre}</h1>
              <p className="mt-3 max-w-md text-bg/80">{modelo.descripcion}</p>
            </Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={modelo.imgReposo} alt="" aria-hidden={true} className="hidden h-20 w-20 shrink-0 object-contain sm:block" />
          </div>
        </div>
      </Section>

      {/* Sobre el modelo — Origen de la forma y el modelo en el espacio
          (textos del catálogo), con su rótulo como en el impreso. */}
      <SplitStory
        id="desarrollo-titulo"
        eyebrow={`Modelo ${modelo.nombre}`}
        titulo="Sobre el modelo"
        parrafos={[modelo.origen, modelo.espacio]}
        rotulos={["Origen", "Espacio"]}
        img={modelo.img}
        imgLabel={modelo.imgLabel}
        reverse
        background="bg"
        mediaFit="contain"
      />

      {/* Ficha técnica — fondo cuadriculado (sección técnica) */}
      <FichaTecnica
        id="ficha-titulo"
        titulo="Ficha técnica"
        items={modelo.ficha}
        ilustracion={modelo.imgReposo}
        ilustracionAlt={`Ilustración del módulo de la celosía ${modelo.nombre}`}
        enlace={{ label: "Ver manual de colocación →", href: "/productos/manual-de-colocacion" }}
      />

      {/* Calculadora de pedido: m² → pallets → lista de pedido / WhatsApp. */}
      <AgregarAlPedido tipo="celosia" slug={modelo.slug} nombre={modelo.nombre} href={modelo.href} img={modelo.img} datos={modelo.pedido} />

      {/* Galería de renders */}
      <Section background="bg" aria-labelledby="galeria-titulo" className="!pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">Aplicaciones</p>
        <h2 id="galeria-titulo" className="mt-2 text-h2 text-text">
          Galería
        </h2>
      </Section>
      <div className="bg-bg">
        <RenderGallery images={galeria} />
      </div>

      {/* Otros modelos */}
      <Section background="dark" aria-labelledby="otros-titulo">
        <h2 id="otros-titulo" className="text-h2 text-bg">
          Otros modelos
        </h2>
        <div className="mt-10">
          <CollectionGrid items={otros} ratio="1/1" columns={4} fit="contain" tone="dark" />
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
          <h2 className="text-h2 text-bg">¿Te imaginás la {modelo.nombre} en tu proyecto?</h2>
          <Button href={ctaPresupuesto.href} variant="dark" className="shrink-0">
            {ctaPresupuesto.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
