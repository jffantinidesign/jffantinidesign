/**
 * Genera las miniaturas recortadas del menú de Productos (public/images/menu).
 *
 * Las fotos de producto tienen el fondo negro "quemado" (sin transparencia),
 * así que sobre un fondo crema se verían como cuadrados negros. Este script
 * recorta la pieza por luminancia (el fondo es un negro parejo y la cerámica
 * contrasta mucho), así el crema se ve detrás de la pieza y por sus calados.
 * Lua y Quadrado (240 × 120) se rotan para quedar verticales.
 *
 * Uso: node scripts/miniaturas-menu.mjs
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SALIDA = "public/images/menu";
const LADO = 128; // 2× del tamaño en pantalla (hasta 48 px) para pantallas retina.

const piezas = [
  { nombre: "celosia-quadrado", src: "public/images/celosias/fantini-celosia-quadrado.webp", rotar: true },
  { nombre: "celosia-art-deco", src: "public/images/celosias/fantini-celosia-art-deco.webp" },
  { nombre: "celosia-prisma", src: "public/images/celosias/fantini-celosia-prisma.webp" },
  { nombre: "celosia-trama", src: "public/images/celosias/fantini-celosia-trama.webp" },
  { nombre: "celosia-lua", src: "public/images/celosias/fantini-celosia-lua.webp", rotar: true },
  { nombre: "teja-colonial", src: "public/images/tejas/colonial-pieza.webp" },
  { nombre: "teja-caribe", src: "public/images/tejas/caribe-pieza.webp" },
];

// Rampa de luminancia → alfa: por debajo de BAJO es fondo, por encima de ALTO
// es pieza; en el medio, borde suave (antialias).
const BAJO = 22;
const ALTO = 60;

mkdirSync(SALIDA, { recursive: true });

for (const p of piezas) {
  const { data, info } = await sharp(p.src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    const a = Math.max(0, Math.min(1, (lum - BAJO) / (ALTO - BAJO)));
    data[i + 3] = Math.round(a * 255);
  }
  let img = sharp(data, { raw: info }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 10 });
  if (p.rotar) img = sharp(await img.png().toBuffer()).rotate(90);
  await img
    .resize(LADO, LADO, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 88, alphaQuality: 100 })
    .toFile(`${SALIDA}/${p.nombre}.webp`);
  console.log("✓", p.nombre);
}
