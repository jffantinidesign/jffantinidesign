import Image from "next/image";

/**
 * Miniatura de un modelo: pieza recortada (fondo transparente, generada con
 * scripts/miniaturas-menu.mjs) sobre una baldosa crema de la paleta.
 */
export function Miniatura({
  src,
  className = "h-10 w-10",
  fondo = "bg-surface/55",
}: {
  src: string;
  className?: string;
  /** Clase de fondo de la baldosa (por defecto el hueso secundario de la marca). */
  fondo?: string;
}) {
  return (
    <span aria-hidden="true" className={`relative block shrink-0 overflow-hidden rounded-md ${fondo} ${className}`}>
      {/* Archivos chicos (~4–11 KB) ya en tamaño final: se sirven tal cual y
          sin lazy-load, para que el menú no muestre baldosas vacías al abrirse. */}
      <Image src={src} alt="" fill sizes="48px" unoptimized loading="eager" className="object-contain p-1" />
    </span>
  );
}
