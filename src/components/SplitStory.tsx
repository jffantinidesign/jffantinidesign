import Image from "next/image";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

interface SplitStoryProps {
  id: string;
  eyebrow: string;
  titulo: string;
  parrafos: string[];
  img?: string;
  imgLabel: string;
  /** Imagen a la derecha en vez de a la izquierda (desktop). */
  reverse?: boolean;
  background?: "bg" | "surface";
  /**
   * "cover" (por defecto): foto a sangre que llena el bloque.
   * "contain": la imagen entera, centrada y con aire, sobre el negro de las
   * fotos de producto (`bg-pieza`) — para piezas recortadas que no deben cortarse.
   */
  mediaFit?: "cover" | "contain";
}

/**
 * Bloque narrativo a pantalla completa: imagen a sangre de un lado, texto
 * editorial del otro (ref. clayimports — "Sustainably made" / "Glazed breeze blocks").
 */
export function SplitStory({
  id,
  eyebrow,
  titulo,
  parrafos,
  img,
  imgLabel,
  reverse = false,
  background = "bg",
  mediaFit = "cover",
}: SplitStoryProps) {
  const contain = mediaFit === "contain";
  const mediaBlock = (
    <div className={`relative aspect-[4/3] lg:aspect-auto ${contain ? "bg-pieza lg:min-h-[32rem]" : ""}`}>
      {img ? (
        <Image
          src={img}
          alt={imgLabel}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={contain ? "object-contain p-10 sm:p-14 lg:p-20" : "object-cover"}
        />
      ) : (
        <ImagePlaceholder ratio="4/3" label={imgLabel} rounded={false} className="h-full" />
      )}
    </div>
  );

  const textBlock = (
    <div className="flex items-center">
      <Reveal className="px-6 py-12 sm:px-10 lg:px-16 lg:py-20">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h2 id={id} className="mt-3 text-h2 text-text">
          {titulo}
        </h2>
        <div className="mt-5 max-w-md space-y-4">
          {parrafos.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-text-muted">
              {p}
            </p>
          ))}
        </div>
      </Reveal>
    </div>
  );

  return (
    <Section background={background} aria-labelledby={id} full className="!py-0">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {reverse ? (
          <>
            {textBlock}
            {mediaBlock}
          </>
        ) : (
          <>
            {mediaBlock}
            {textBlock}
          </>
        )}
      </div>
    </Section>
  );
}
