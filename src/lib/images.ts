// Calidad de compresión para fotos y renders servidos con next/image.
// Los originales en /public son masters casi sin pérdida (JPEG q95 4:4:4
// generados desde los PNG del estudio), así que la única compresión real es
// esta. 90 evita bandas en degradés y sombras suaves de los renders; el resto
// (logos, patrones, miniaturas) usa el 75 por defecto. Debe figurar en
// `images.qualities` de next.config.ts.
export const IMG_QUALITY = 90;
