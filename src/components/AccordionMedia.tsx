import Image from "next/image";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Accordion, type AccordionItem } from "@/components/Accordion";

interface AccordionMediaProps {
  id: string;
  eyebrow: string;
  titulo: string;
  intro?: string;
  items: AccordionItem[];
  img?: string;
  imgLabel: string;
  /** Imagen a la izquierda en vez de a la derecha (desktop). */
  reverse?: boolean;
  background?: "bg" | "surface";
}

/**
 * Acordeón de specs/proceso junto a una foto grande (ref. clayimports —
 * bloque "Breeze blocks" con "How they're made" / "Installation & planning").
 */
export function AccordionMedia({
  id,
  eyebrow,
  titulo,
  intro,
  items,
  img,
  imgLabel,
  reverse = false,
  background = "surface",
}: AccordionMediaProps) {
  const mediaBlock = (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)]">
      {img ? (
        <Image
          src={img}
          alt={imgLabel}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
      ) : (
        <ImagePlaceholder ratio="4/3" label={imgLabel} className="h-full" />
      )}
    </div>
  );

  return (
    <Section background={background} aria-labelledby={id}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
        {reverse && <Reveal>{mediaBlock}</Reveal>}
        <Reveal>
          <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
          <h2 id={id} className="mt-3 text-h2 text-text">
            {titulo}
          </h2>
          {intro && <p className="mt-4 max-w-md text-base leading-relaxed text-text-muted">{intro}</p>}
          <div className="mt-8">
            <Accordion items={items} />
          </div>
        </Reveal>
        {!reverse && <Reveal>{mediaBlock}</Reveal>}
      </div>
    </Section>
  );
}
