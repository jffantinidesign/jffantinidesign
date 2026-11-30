/** Validación compartida entre cliente y API route (nunca confiar solo en el front). */

export function clean(value: unknown, maxLen = 1000, multilinea = false): string {
  if (typeof value !== "string") return "";
  // Quita caracteres de control y limita longitud antes de reenviar o reflejar.
  // En textos multilínea (mensaje) se conservan los saltos de línea.
  const control = multilinea ? /[\x00-\x09\x0B-\x1F\x7F]/g : /[\x00-\x1F\x7F]/g;
  return value
    .replace(/\r\n?/g, "\n")
    .replace(control, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLen);
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function isPhone(value: string): boolean {
  return /^[\d\s()+-]{6,25}$/.test(value);
}

export const TIPOS_CONSULTA = ["Presupuesto", "Asesoramiento", "Otro"] as const;
export type TipoConsulta = (typeof TIPOS_CONSULTA)[number];

export const PRODUCTOS_INTERES = ["Tejas", "Celosías", "Ambos"] as const;
export type ProductoInteres = (typeof PRODUCTOS_INTERES)[number];

/** Límites compartidos entre la validación y los `maxLength` de los inputs. */
export const CONTACTO_LIMITS = {
  nombre: 120,
  email: 160,
  telefono: 30,
  tipoConsulta: 20,
  productoInteres: 20,
  mensaje: 2000,
  website: 200, // honeypot
} as const;

export interface ContactoPayload {
  nombre: string;
  email: string;
  telefono: string;
  tipoConsulta: TipoConsulta | "";
  productoInteres: ProductoInteres | "";
  mensaje: string;
  /** honeypot: debe llegar vacío (si viene relleno, es un bot). */
  website?: string;
}

export function validateContacto(data: Record<string, unknown>): {
  ok: boolean;
  errors: Partial<Record<keyof ContactoPayload, string>>;
  value: ContactoPayload;
} {
  const value: ContactoPayload = {
    nombre: clean(data.nombre, CONTACTO_LIMITS.nombre),
    email: clean(data.email, CONTACTO_LIMITS.email),
    telefono: clean(data.telefono, CONTACTO_LIMITS.telefono),
    tipoConsulta: clean(data.tipoConsulta, CONTACTO_LIMITS.tipoConsulta) as TipoConsulta,
    productoInteres: clean(data.productoInteres, CONTACTO_LIMITS.productoInteres) as ProductoInteres,
    mensaje: clean(data.mensaje, CONTACTO_LIMITS.mensaje, true),
    website: clean(data.website, CONTACTO_LIMITS.website),
  };

  const errors: Partial<Record<keyof ContactoPayload, string>> = {};
  if (value.nombre.length < 2) errors.nombre = "Contanos tu nombre.";
  if (!isEmail(value.email)) errors.email = "Ingresá un email válido.";
  if (value.telefono && !isPhone(value.telefono))
    errors.telefono = "Revisá el teléfono (podés dejarlo vacío).";
  if (value.tipoConsulta && !TIPOS_CONSULTA.includes(value.tipoConsulta as TipoConsulta))
    errors.tipoConsulta = "Elegí una opción válida.";
  if (
    value.productoInteres &&
    !PRODUCTOS_INTERES.includes(value.productoInteres as ProductoInteres)
  )
    errors.productoInteres = "Elegí una opción válida.";
  if (value.mensaje.length < 10) errors.mensaje = "Contanos un poco más sobre tu proyecto.";

  return { ok: Object.keys(errors).length === 0, errors, value };
}
