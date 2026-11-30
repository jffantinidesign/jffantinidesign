import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { IMG_QUALITY } from "@/lib/images";
import { contacto, envios } from "@/lib/content";
import { CONTACT, whatsappLink } from "@/lib/site";
import { sinPendiente } from "@/lib/pendiente";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd, breadcrumbData, webPageData } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: contacto.meta.title,
  description: contacto.meta.description,
  path: "/contacto",
  image: contacto.meta.ogImage,
  imageAlt: contacto.meta.ogAlt,
});

export default function ContactoPage() {
  const { hero, datos, mapa } = contacto;

  return (
    <>
      <JsonLd
        data={webPageData({
          type: "ContactPage",
          name: "Contacto y presupuesto",
          description: contacto.meta.description,
          path: "/contacto",
        })}
      />
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Contacto", path: "/contacto" },
        ])}
      />

      <Section background="dark" full className="relative isolate overflow-hidden">
        <Image
          src={hero.img}
          quality={IMG_QUALITY}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          priority
          className="-z-20 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-dark/90 via-dark/70 to-dark/35" />
        <div className="container-app">
          <p className="font-mono text-sm font-semibold uppercase tracking-widest text-surface">{hero.kicker}</p>
          <h1 className="mt-4 text-h1 text-bg">{hero.titulo}</h1>
          <p className="mt-5 max-w-2xl text-lg text-bg/80">{hero.subcopy}</p>
        </div>
      </Section>

      <Section background="bg">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          {/* Formulario */}
          <div id="form" className="scroll-mt-24">
            <ContactForm />
          </div>

          {/* Datos directos */}
          <aside className="space-y-6">
            <div>
              <h2 className="text-h3 text-text">{datos.titulo}</h2>
            </div>
            <ul className="space-y-4 text-sm text-text">
              <li>
                <span className="block font-semibold">Dirección</span>
                <span className="text-text-muted">{CONTACT.address}</span>
              </li>
              <li>
                <span className="block font-semibold">WhatsApp</span>
                <a
                  href={whatsappLink("Hola Fantini, quería hacerles una consulta.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent hover:text-accent-hover"
                >
                  {CONTACT.whatsappDisplay} →
                </a>
              </li>
              <li>
                <span className="block font-semibold">Email</span>
                <a href={`mailto:${CONTACT.email}`} className="text-text-muted hover:text-accent">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <span className="block font-semibold">Redes</span>
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent">
                    Instagram
                  </a>
                  <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent">
                    Facebook
                  </a>
                </span>
              </li>
              <li>
                <span className="block font-semibold">Horarios</span>
                <span className="text-text-muted">{sinPendiente(CONTACT.horarios)}</span>
              </li>
              <li>
                <span className="block font-semibold">{envios.titulo}</span>
                <span className="text-text-muted">{envios.texto}</span>
              </li>
            </ul>
          </aside>
        </div>

        {/* Mapa */}
        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-h3 text-text">{mapa.titulo}</h2>
            <a
              href={CONTACT.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm font-semibold text-accent hover:text-accent-hover"
            >
              Ver en Google Maps →
            </a>
          </div>
          <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-[var(--radius)] border border-border">
            <iframe
              title={mapa.imgLabel}
              src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapsQuery)}&output=embed`}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
