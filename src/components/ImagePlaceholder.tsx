import type { Ratio } from "@/lib/content";

const ratioClass: Record<Ratio, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
  "3/1": "aspect-[3/1]",
};

interface ImagePlaceholderProps {
  ratio?: Ratio;
  /** Describe la imagen esperada; queda como alt provisional (SEO §6). */
  label: string;
  className?: string;
  /** Redondeo de esquinas (por defecto usa el radius del sistema). */
  rounded?: boolean;
}

/**
 * Bloque gris con ícono central + label del tipo de imagen esperada.
 * Reemplazable 1:1 por <Image> de next/image cuando lleguen las fotos reales
 * (mantener el mismo `label` como base del `alt`).
 */
export function ImagePlaceholder({
  ratio = "16/9",
  label,
  className = "",
  rounded = true,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex ${ratioClass[ratio]} w-full flex-col items-center justify-center gap-3 border border-border bg-surface text-text-muted ${
        rounded ? "rounded-[var(--radius)]" : ""
      } ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        className="h-8 w-8 opacity-70"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span className="max-w-[80%] text-center text-xs leading-snug">{label}</span>
    </div>
  );
}
