import type { Metadata } from "next";
import { contacto } from "@/lib/content";
import { CONTACT, whatsappLink } from "@/lib/site";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { JsonLd, breadcrumbData } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: contacto.meta.title,
  description: contacto.meta.description,
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  const { hero, datos, mapa } = contacto;

  return (
    <>
      <JsonLd
        data={breadcrumbData([
          { name: "Inicio", path: "/" },
          { name: "Contacto", path: "/contacto" },
        ])}
      />

      <Section background="surface">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">{hero.kicker}</p>
        <h1 className="mt-4 text-h1 text-text">{hero.titulo}</h1>
        <p className="mt-5 max-w-2xl text-lg text-text-muted">{hero.subcopy}</p>
      </Section>

      <Section background="bg">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          {/* Formulario */}
          <div>
            <ContactForm />
          </div>

          {/* Datos directos */}
          <aside className="space-y-6">
            <div>
              <h2 className="text-h3 text-text">{datos.titulo}</h2>
              <p className="mt-1 text-xs text-text-muted">{datos.pendiente}</p>
            </div>
            <ul className="space-y-4 text-sm text-text">
              <li>
                <span className="block font-semibold">Dirección</span>
                <span className="text-text-muted">{CONTACT.address}</span>
              </li>
              <li>
                <span className="block font-semibold">Teléfono</span>
                <a href={`tel:${CONTACT.phoneDisplay.replace(/\s/g, "")}`} className="text-text-muted hover:text-accent">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="block font-semibold">WhatsApp</span>
                <a
                  href={whatsappLink("Hola Tejas Fantini, quería hacerles una consulta.")}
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
                <span className="block font-semibold">Horarios</span>
                <span className="text-text-muted">{CONTACT.horarios}</span>
              </li>
            </ul>
          </aside>
        </div>

        {/* Mapa (placeholder hasta confirmar dirección) */}
        <div className="mt-12">
          <ImagePlaceholder ratio="16/9" label={mapa.imgLabel} />
        </div>
      </Section>
    </>
  );
}
