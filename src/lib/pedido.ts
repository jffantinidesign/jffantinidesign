/**
 * Lista de pedido ("carrito" sin precios): el visitante suma modelos con los
 * m² que necesita y la consulta sale armada por WhatsApp. Se vende por pallet
 * completo, así que los m² pedidos se redondean al pallet.
 *
 * El estado vive en un store de módulo persistido en localStorage y se lee con
 * useSyncExternalStore (sin provider en el layout).
 */

import { modelosPedibles, type DatosPedido, type ModeloPedible } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

/** Tope de m² por modelo: más que esto es un error de tipeo o un pedido para hablar directo. */
export const M2_MAX = 100_000;

/**
 * Convierte lo que escribe la persona en m². Acepta coma decimal ("12,5") y
 * punto de miles ("1.000" = mil, como se escribe en Argentina). Devuelve null
 * si no es un número positivo o supera M2_MAX. Redondea a 2 decimales.
 */
export function parseM2(texto: string): number | null {
  let t = String(texto).trim().replace(/\s/g, "");
  if (!t) return null;
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "").replace(",", ".");
  else t = t.replace(",", ".");
  if (!/^\d*\.?\d+$/.test(t)) return null;
  return validarM2(Number(t));
}

/** m² numéricos válidos (positivos, con tope) redondeados a 2 decimales, o null. */
export function validarM2(n: unknown): number | null {
  if (typeof n !== "number" || !Number.isFinite(n)) return null;
  const r = Math.round(n * 100) / 100;
  return r > 0 && r <= M2_MAX ? r : null;
}

/** true si el texto es un número válido pero pasa el tope (para avisar). */
export function superaMaximo(texto: string): boolean {
  const n = Number(String(texto).replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) && n > M2_MAX;
}

const catalogo: ModeloPedible[] = [...modelosPedibles.tejas, ...modelosPedibles.celosias];

export type TipoProducto = "teja" | "celosia";

export interface ItemPedido {
  tipo: TipoProducto;
  slug: string;
  nombre: string;
  href: string;
  m2: number;
  datos: DatosPedido;
}

export interface CalculoPedido {
  pallets: number;
  m2Final: number;
  piezas: number;
  /** true si pidió menos que un pallet (se redondea al mínimo). */
  bajoMinimo: boolean;
}

/** Redondea al pallet completo (mínimo 1). */
export function calcularPedido(datos: DatosPedido, m2: number): CalculoPedido {
  const pedido = Number.isFinite(m2) && m2 > 0 ? m2 : 0;
  // El epsilon evita que 10,0000001 m² (error de coma flotante) sume un pallet.
  const pallets = Math.max(1, Math.ceil(pedido / datos.m2Pallet - 1e-9));
  return {
    pallets,
    m2Final: pallets * datos.m2Pallet,
    piezas: pallets * datos.piezasPallet,
    bajoMinimo: pedido < datos.m2Pallet,
  };
}

const fmt = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 });
export const formatoNumero = (n: number) => fmt.format(n);

export const etiquetaTipo: Record<TipoProducto, string> = { teja: "Teja", celosia: "Celosía" };

/** Línea de un ítem: "Celosía Prisma: 12 m² → 3 pallets (15 m², 690 piezas)". */
export function lineaItem(item: ItemPedido): string {
  const c = calcularPedido(item.datos, item.m2);
  return `${etiquetaTipo[item.tipo]} ${item.nombre}: ${formatoNumero(item.m2)} m² → ${formatoNumero(c.pallets)} ${
    c.pallets === 1 ? "pallet" : "pallets"
  } (${formatoNumero(c.m2Final)} m², ${formatoNumero(c.piezas)} piezas)${c.bajoMinimo ? " — pedido mínimo" : ""}`;
}

/** Datos de contacto que se suman al mensaje cuando el pedido sale del formulario. */
export interface ContactoPedido {
  nombre?: string;
  email?: string;
  telefono?: string;
  comentarios?: string;
}

export function mensajePedido(items: ItemPedido[], localidad?: string, contacto?: ContactoPedido): string {
  const lineas = [
    contacto
      ? "Hola Fantini, quiero pedir un presupuesto:"
      : items.length === 1
        ? "Hola Fantini, quiero consultar por:"
        : "Hola Fantini, quiero consultar este pedido:",
    ...items.map((i) => `• ${lineaItem(i)}`),
  ];
  const destino = localidad?.trim();
  if (destino) lineas.push(`Envío a: ${destino}`);
  const comentarios = contacto?.comentarios?.trim();
  if (comentarios) lineas.push("", `Comentarios: ${comentarios}`);
  if (contacto) {
    const datos = [
      contacto.nombre && `Nombre: ${contacto.nombre}`,
      contacto.email && `Email: ${contacto.email}`,
      contacto.telefono && `Teléfono: ${contacto.telefono}`,
    ].filter(Boolean) as string[];
    if (datos.length) lineas.push("", "Mis datos:", ...datos);
  }
  lineas.push("", "¿Me pasan precio y costo de envío? Gracias.");
  return lineas.join("\n");
}

export const linkPedido = (items: ItemPedido[], localidad?: string, contacto?: ContactoPedido) =>
  whatsappLink(mensajePedido(items, localidad, contacto));

/** Evento de window: un producto "llegó" al ícono del header (dispara su salto). */
export const EVENTO_LLEGADA = "fantini:pedido-llegada";

/* ------------------------------- STORE ------------------------------- */

const CLAVE = "fantini-pedido";
const VACIO: ItemPedido[] = [];

let items: ItemPedido[] = VACIO;
let cargado = false;
let abierto = false;
const oyentes = new Set<() => void>();

function avisar() {
  oyentes.forEach((f) => f());
}

/**
 * Reconstruye un ítem desde lo guardado. En localStorage solo se guarda
 * tipo + slug + m²: nombre, link y datos de pallet salen siempre del catálogo
 * actual. Así un dato corregido (ej. piezas por pallet) se aplica también a
 * pedidos viejos, y un valor manipulado a mano no puede inyectar links ni
 * datos raros. Lo que no está en el catálogo se descarta.
 */
function desdeGuardado(crudo: unknown): ItemPedido | null {
  if (!crudo || typeof crudo !== "object") return null;
  const { tipo, slug, m2 } = crudo as Record<string, unknown>;
  const modelo = catalogo.find((m) => m.tipo === tipo && m.slug === slug);
  const metros = validarM2(m2);
  if (!modelo || metros === null) return null;
  return { tipo: modelo.tipo, slug: modelo.slug, nombre: modelo.nombre, href: modelo.href, m2: metros, datos: modelo.datos };
}

/** Valida y normaliza una lista: solo modelos del catálogo, sin duplicados. */
function normalizar(lista: unknown): ItemPedido[] {
  if (!Array.isArray(lista)) return VACIO;
  const vistos = new Set<string>();
  const out: ItemPedido[] = [];
  for (const crudo of lista.slice(0, 50)) {
    const item = desdeGuardado(crudo);
    if (!item || vistos.has(`${item.tipo}-${item.slug}`)) continue;
    vistos.add(`${item.tipo}-${item.slug}`);
    out.push(item);
  }
  return out;
}

function cargar() {
  if (cargado || typeof window === "undefined") return;
  cargado = true;
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    items = crudo ? normalizar(JSON.parse(crudo)) : VACIO;
  } catch {
    items = VACIO;
  }
}

function guardar(nuevos: ItemPedido[]) {
  items = nuevos;
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(nuevos.map(({ tipo, slug, m2 }) => ({ tipo, slug, m2 }))));
  } catch {
    /* modo privado o storage lleno: el pedido sigue en memoria */
  }
  avisar();
}

export function suscribir(f: () => void) {
  oyentes.add(f);
  // Sincroniza entre pestañas.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== CLAVE) return;
    cargado = false;
    cargar();
    f();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    oyentes.delete(f);
    window.removeEventListener("storage", onStorage);
  };
}

export function leerItems(): ItemPedido[] {
  cargar();
  return items;
}
export const leerItemsServidor = () => VACIO;

export const leerAbierto = () => abierto;
export const leerAbiertoServidor = () => false;

export function abrirPedido(valor = true) {
  abierto = valor;
  avisar();
}

/** Agrega el modelo o, si ya estaba, reemplaza sus m². */
export function agregarItem(entrada: ItemPedido) {
  cargar();
  // Pasa por el mismo filtro que lo guardado: modelo del catálogo y m² válidos.
  const item = desdeGuardado(entrada);
  if (!item) return;
  const resto = items.filter((i) => !(i.tipo === item.tipo && i.slug === item.slug));
  const previo = items.findIndex((i) => i.tipo === item.tipo && i.slug === item.slug);
  const nuevos = [...resto];
  nuevos.splice(previo === -1 ? nuevos.length : previo, 0, item);
  guardar(nuevos);
}

export function actualizarM2(tipo: TipoProducto, slug: string, m2: number) {
  cargar();
  const metros = validarM2(m2);
  if (metros === null) return;
  guardar(items.map((i) => (i.tipo === tipo && i.slug === slug ? { ...i, m2: metros } : i)));
}

export function quitarItem(tipo: TipoProducto, slug: string) {
  cargar();
  guardar(items.filter((i) => !(i.tipo === tipo && i.slug === slug)));
}

export function vaciarPedido() {
  guardar([]);
}
