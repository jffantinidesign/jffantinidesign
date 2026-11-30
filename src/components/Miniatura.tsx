import Image from "next/image";

/**
 * Miniatura de un modelo: foto de la pieza sobre el negro de producto.
 * `zoom` amplía las fotos de teja, que tienen mucho margen alrededor.
 */
export function Miniatura({ src, zoom, className = "h-10 w-10" }: { src: string; zoom?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`relative block shrink-0 overflow-hidden rounded-md bg-pieza ${className}`}>
      <Image src={src} alt="" fill sizes="48px" className={`object-contain p-0.5 ${zoom ? "scale-[1.8]" : ""}`} />
    </span>
  );
}
