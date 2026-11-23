import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { CSSProperties } from "react";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import { nosotros } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { JsonLd, breadcrumbData, webPageData } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: nosotros.meta.title,
  description: nosotros.meta.description,
  path: "/nosotros",
  image: nosotros.meta.ogImage,
  imageAlt: nosotros.meta.ogAlt,
});

/** Pone en cursiva el nombre de la nueva etapa dentro de un párrafo. */
const MARCA = "Fantini. Materia y Diseño";
function conMarca(texto: string) {
  const i = texto.indexOf(MARCA);
  if (i === -1) return texto;
  return (
    <>
      {texto.slice(0, i)}
      <em className="text-bg">{MARCA}</em>
      {texto.slice(i + MARCA.length)}
    </>
  );
}

export default function NosotrosPage() {
  const { hero, historia, archivo, nuevaMirada, hitos, cta } = nosotros;
  // Proporción de cada foto de archivo como fracción de columna: así las dos
  // quedan a la misma altura sin recortar ninguna.
  const columnas = archivo.imagenes.map((img) => `${(img.width / img.height).toFixed(3)}fr`).join(" ");

  return (
    <>
      <JsonLd
        data={webPageData({
          type: "AboutPage",
          name: "Nuestra historia",
          description: nosotros.meta.description,
          path: "/nosotros",
        })}
      />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Nosotros", path: "/nosotros" },
        ])}
      />

      {/* Hero — la arcilla a sangre: "nuestro trabajo empieza en la tierra".
          Texto anclado abajo a la izquierda (regla 80/20 del manual).
          En celu (vertical) ocupa casi toda la pantalla y la foto entra entera
          a lo alto; en PC la foto es vertical y la pantalla apaisada, así que
          la franja es más baja y se centra en el valle con el horizonte. */}
      <Section
        background="dark"
        full
        className="relative isolate flex min-h-[82svh] items-end overflow-hidden !py-0 lg:h-[58svh] lg:min-h-[420px] lg:max-h-[600px]"
      >
        <Image
          src={hero.img}
          quality={IMG_QUALITY}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_62%] lg:object-[50%_40%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-dark/85 via-dark/35 to-dark/10" />
        <div className="container-app pb-14 pt-40 sm:pb-20 lg:pb-16 lg:pt-28">
          <p className="font-mono text-sm font-semibold uppercase tracking-widest text-bg/85">{hero.kicker}</p>
          <h1 className="mt-5 max-w-3xl text-h1 text-bg">{hero.titulo}</h1>
        </div>
      </Section>

      {/* Nuestra historia — la foto histórica en B/N ocupa media pantalla; del
          otro lado, el texto centrado en vertical (sin el vacío del medio). */}
      <Section background="bg" full className="!py-0" aria-labelledby="historia-titulo">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <Reveal variant="left" className="relative aspect-[3/4] lg:aspect-auto lg:min-h-[88vh]">
            <Image
              src={historia.img}
              quality={IMG_QUALITY}
              alt={historia.imgLabel}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>

          <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-20 xl:px-24">
            <Reveal>
              <Image
                src="/brand/sellos/Fantini-1955-negro.svg"
                alt="Desde 1955"
                width={180}
                height={22}
                className="h-auto w-32 sm:w-40"
              />
              <h2 id="historia-titulo" className="mt-10 text-h2 text-text">
                {historia.titulo}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-text sm:text-xl">{historia.lead}</p>
            </Reveal>

            <Reveal delay={150} className="mt-10 max-w-lg">
              <div className="h-px w-16 bg-text/30" aria-hidden="true" />
              <div className="mt-8 space-y-5">
                {historia.parrafos.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-text-muted sm:text-lg">
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-10 font-mono text-xs uppercase tracking-widest text-text/50">{historia.imgCaption}</p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Archivo — fotos apaisadas a la misma altura (si hay más de una). Tope de
          ancho para no estirar los escaneos más allá de su resolución. */}
      <Section background="dark" full aria-label={archivo.kicker}>
        <div className={`mx-auto px-4 sm:px-6 ${archivo.imagenes.length > 1 ? "max-w-[1600px]" : "max-w-4xl"}`}>
          <Reveal>
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-surface">{archivo.kicker}</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:[grid-template-columns:var(--cols)]" style={{ "--cols": columnas } as CSSProperties}>
            {archivo.imagenes.map((img, i) => (
              <Reveal key={img.src} delay={i * 120}>
                <figure>
                  <Image
                    src={img.src}
                    quality={IMG_QUALITY}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full rounded-[var(--radius)]"
                  />
                  <figcaption className="mt-3 font-mono text-xs uppercase tracking-widest text-bg/55">
                    {img.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Una nueva mirada sobre la materia — título y bajada a un lado, el
          texto del otro; cierra con la firma de la nueva etapa. */}
      <Section background="dark" className="relative isolate overflow-hidden" aria-labelledby="mirada-titulo">
        <Image
          src={nuevaMirada.img}
          quality={IMG_QUALITY}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        {/* Velo más denso del lado del texto largo para que se lea cómodo. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-dark/75 via-dark/80 to-dark/90 lg:bg-gradient-to-r lg:from-dark/70 lg:via-dark/80 lg:to-dark/90" />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <Image
                src="/brand/sellos/Fantini-MateriaYDiseno-hueso.svg"
                alt="Materia y diseño"
                width={360}
                height={33}
                className="h-auto w-40 sm:w-52"
              />
              <h2 id="mirada-titulo" className="mt-10 text-h2 text-bg">
                {nuevaMirada.titulo}
              </h2>
            </Reveal>
            {/* La bajada, oración por oración: cada línea entra desde la izquierda, escalonada. */}
            <p className="mt-8 flex flex-col gap-1 text-xl leading-snug text-bg sm:text-2xl">
              {nuevaMirada.lead.map((frase, i) => (
                <Reveal key={frase} as="span" variant="left" delay={250 + i * 450} className="reveal-slow block">
                  {frase}
                </Reveal>
              ))}
            </p>
          </div>

          <Reveal delay={150} className="lg:pt-24">
            <div className="space-y-5">
              {nuevaMirada.parrafos.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-bg/80 sm:text-lg">
                  {conMarca(p)}
                </p>
              ))}
            </div>
            <p className="mt-10 border-t border-bg/25 pt-6 text-lg italic text-bg">{nuevaMirada.firma}</p>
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
