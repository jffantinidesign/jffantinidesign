// Los datos que faltan confirmar con el cliente se marcan en content.ts / site.ts
// con "[PENDIENTE: …]". Esas marcas son notas de trabajo: nunca se muestran en
// el sitio. Estos helpers las filtran al renderizar.

const MARCA = /\s*[—–-]?\s*\[PENDIENTE[^\]]*\]/g;

/** true si el texto contiene una marca de pendiente (dato sin confirmar). */
export function tienePendiente(texto?: string | null): boolean {
  return !!texto && texto.includes("[PENDIENTE");
}

/** El texto sin las marcas "[PENDIENTE: …]" (y el guion que las precede). */
export function sinPendiente(texto: string): string {
  return texto.replace(MARCA, "").trim();
}
