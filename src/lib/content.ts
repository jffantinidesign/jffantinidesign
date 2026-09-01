/**
 * Fuente única de todo el copy y los datos de contenido del sitio.
 * Ninguna cadena de texto de marca vive en los componentes: se ajusta acá.
 * [PENDIENTE: ...] marca datos que faltan confirmar con el cliente.
 * Copy en borrador de trabajo — no fabricar reseñas, testimonios ni specs.
 */

import { TRAYECTORIA_ANIOS } from "@/lib/site";

export type Ratio = "16/9" | "4/3" | "1/1" | "3/4" | "3/1";

export interface ValueItem {
  titulo: string;
  descripcion: string;
}

export interface TileItem {
  nombre: string;
  descripcion: string;
  imgLabel: string; // label del ImagePlaceholder
  href?: string;
  /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de producto. */
  img?: string;
  /** Imagen de reposo, visible antes del hover — reemplazar por foto real de producto. */
  imgReposo?: string;
}

/* ------------------------------ INICIO ------------------------------ */
export const home = {
  meta: {
    title: `${"Tejas Fantini"} — Tejas cerámicas y celosías | Colonia Caroya`,
    description:
      "Fábrica de tejas coloniales cerámicas con más de 60 años de oficio en Colonia Caroya, Córdoba. Fabricación propia. Conocé nuestras tejas y la nueva línea de celosías.",
  },
  hero: {
    kicker: "Colonia Caroya, Córdoba",
    titulo: `Tejas cerámicas con ${TRAYECTORIA_ANIOS} años de oficio.`,
    subcopy:
      "Fabricamos tejas coloniales de cerámica con la misma dedicación de siempre. Ahora sumamos las celosías: una forma nueva de dividir ambientes sin obra pesada.",
    ctaPrimario: { label: "Ver productos", href: "/productos" },
    ctaSecundario: { label: "Pedir presupuesto", href: "/contacto" },
    imgLabel: "Foto: techo terminado con tejas Fantini",
  },
  lineas: {
    titulo: "Dos líneas, un mismo oficio",
    items: [
      {
        nombre: "Tejas",
        descripcion:
          "La línea tradicional: tejas coloniales cerámicas para techos que duran generaciones.",
        imgLabel: "Foto: tejas coloniales apiladas",
        img: "/images/tejas-referencia.jpg",
        imgReposo: "/images/tejas-reposo.png",
        href: "/productos/tejas",
      },
      {
        nombre: "Celosías",
        descripcion:
          "El lanzamiento: divisores de ambiente de cerámica, una alternativa moderna al Durlock.",
        imgLabel: "Foto: celosía cerámica dividiendo un ambiente",
        img: "/images/celosias-referencia.jpg",
        imgReposo: "/images/celosias-reposo.png",
        href: "/productos/celosias",
      },
    ] satisfies TileItem[],
  },
  porque: {
    titulo: "Por qué Fantini",
    items: [
      {
        titulo: "60 años de trayectoria",
        descripcion:
          "Tres generaciones fabricando tejas cerámicas en Colonia Caroya. El oficio no se improvisa.",
      },
      {
        titulo: "Fabricación propia",
        descripcion:
          "Producimos en nuestra planta, de principio a fin. Controlamos cada pieza que sale.",
      },
      {
        titulo: "Asesoramiento real",
        descripcion:
          "Te ayudamos a elegir el producto y la cantidad justa para tu proyecto, sin vueltas.",
      },
      {
        titulo: "Calidad del cerámico",
        descripcion:
          "Material natural, resistente y estable en el tiempo. Estética que mejora con los años.",
      },
    ] satisfies ValueItem[],
  },
  trayectoria: {
    dato: `${TRAYECTORIA_ANIOS}`,
    unidad: "años",
    frase:
      "Seis décadas cociendo barro en Colonia Caroya. Cada teja lleva ese oficio adentro.",
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de la fábrica/horno. */
    img: "/images/trayectoria-fondo.jpg",
    imgLabel: "Foto: textura de tejas coloniales de barro cocido",
  },
  pruebaSocial: {
    titulo: "Lo que dicen nuestros clientes",
    // Calificación real de Google (ver site.ts RATING). No fabricar reseñas.
    resumen: "4,6★ en Google · más de 60 opiniones",
    reseñas: [] as { autor: string; texto: string }[],
    pendiente: "[PENDIENTE: sumar 2–3 reseñas reales de Google verificadas]",
  },
  ctaFinal: {
    titulo: "Contanos tu proyecto",
    subcopy: "Te pasamos un presupuesto o te asesoramos, como te quede mejor.",
    cta: { label: "Pedir presupuesto", href: "/contacto" },
  },
};

/* ----------------------------- NOSOTROS ----------------------------- */
export const nosotros = {
  meta: {
    title: "Nuestra historia — Tejas Fantini",
    description:
      "Más de 60 años fabricando tejas coloniales cerámicas en Colonia Caroya, Córdoba. La historia de un oficio de familia.",
  },
  hero: {
    kicker: "Nosotros",
    titulo: "Nuestra historia",
    subcopy: `Más de ${TRAYECTORIA_ANIOS} años haciendo tejas cerámicas en Colonia Caroya.`,
  },
  manifiesto: {
    cita: "El oficio no se apura: el barro tiene sus tiempos y nosotros los respetamos.",
    // [PENDIENTE: texto real de la historia de la familia Fantini].
    parrafos: [
      "[PENDIENTE: relato real de los 60 años] Somos una fábrica de familia en Colonia Caroya. Empezamos hace más de seis décadas cociendo barro para hacer tejas, y seguimos en lo mismo: producir piezas de cerámica que aguanten el tiempo y le den carácter a cada techo.",
      "Con los años sumamos oficio, máquinas y una línea hermana de ladrillos cerámicos. Hoy damos un paso más con las celosías, llevando el mismo material noble a los espacios interiores.",
    ],
    imgLabel: "Foto histórica: la fábrica Fantini / horno original",
  },
  hitos: {
    titulo: "Hitos",
    // [PENDIENTE: fechas y datos reales]. Si no hay datos verificables, esta
    // sección queda oculta hasta confirmarlos con el cliente.
    pendiente: "[PENDIENTE: línea de tiempo con hitos reales — dejar oculta hasta tener datos]",
    items: [] as { año: string; texto: string }[],
  },
  valores: {
    titulo: "Cómo trabajamos",
    items: [
      {
        titulo: "Material noble",
        descripcion: "Cerámico de barro, natural y resistente. Nada de atajos.",
      },
      {
        titulo: "Producción propia",
        descripcion: "Todo sale de nuestra planta, con control pieza por pieza.",
      },
      {
        titulo: "Cerca del cliente",
        descripcion: "Asesoramos de verdad: te decimos lo que te conviene, no lo que más vendemos.",
      },
    ] satisfies ValueItem[],
  },
  cta: { titulo: "¿Arrancamos tu proyecto?", cta: { label: "Contactanos", href: "/contacto" } },
};

/* -------------------------- PRODUCTOS (HUB) ------------------------- */
export const productosHub = {
  meta: {
    title: "Productos — Tejas y Celosías | Tejas Fantini",
    description:
      "Dos líneas de cerámica de fabricación propia: tejas coloniales tradicionales y la nueva línea de celosías para dividir ambientes.",
  },
  hero: {
    kicker: "Productos",
    titulo: "Nuestros productos",
    subcopy: "Dos líneas, el mismo cerámico de fabricación propia.",
  },
  bloques: [
    {
      nombre: "Tejas",
      descripcion:
        "Tejas coloniales cerámicas para techos tradicionales. La línea de siempre, con la calidad de siempre.",
      imgLabel: "Foto: techo terminado con tejas coloniales Fantini",
      // Imagen de referencia (banco de imágenes) — reemplazar por foto real de producto.
      img: "/images/tejas-reposo.png",
      href: "/productos/tejas",
      cta: "Ver tejas",
      nuevo: false,
    },
    {
      nombre: "Celosías",
      descripcion:
        "Divisores de ambiente de cerámica: una alternativa moderna y estética al Durlock, sin obra pesada.",
      imgLabel: "Foto: celosía cerámica como divisor de living",
      // Imagen de referencia (banco de imágenes) — reemplazar por foto real de producto.
      img: "/images/celosias-reposo.png",
      href: "/productos/celosias",
      cta: "Ver celosías",
      nuevo: true,
    },
  ],
};

/* ------------------------------- TEJAS ------------------------------ */
export const tejas = {
  meta: {
    title: "Tejas coloniales cerámicas | Tejas Fantini",
    description:
      "Tejas coloniales de cerámica de fabricación propia en Colonia Caroya. Resistentes, estéticas y pensadas para durar. Pedí tu presupuesto.",
  },
  hero: {
    kicker: "Línea tradicional",
    titulo: "Tejas coloniales cerámicas",
    subcopy:
      "La teja de siempre, hecha como corresponde. Cerámico de barro cocido para techos que duran generaciones.",
    disponibilidad: "Fabricación propia · consultá plazos y cantidades",
    ctaPrimario: { label: "Pedir presupuesto", href: "/contacto" },
    ctaSecundario: { label: "Pedir asesoramiento", href: "/contacto" },
    imgLabel: "Foto: primer plano de teja colonial Fantini",
    // Imágenes de referencia (banco de imágenes) — reemplazar por fotos reales de producto.
    imagenes: [
      { src: "/images/tejas-reposo.png", alt: "Foto: techo terminado con tejas coloniales Fantini" },
      { src: "/images/tejas-referencia.jpg", alt: "Foto: pila de tejas coloniales recién cocidas" },
    ],
  },
  descripcion: {
    titulo: "La teja colonial de Fantini",
    parrafos: [
      "Nuestras tejas coloniales se fabrican con barro de la zona, moldeado y cocido en nuestra planta de Colonia Caroya. El resultado es una pieza resistente, estable y con esa estética cálida que solo da el cerámico.",
      "[PENDIENTE: completar con datos reales de proceso, medidas y rendimiento por m².]",
    ],
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de planta. */
    img: "/images/tejas-referencia.jpg",
    imgLabel: "Foto: pila de tejas coloniales recién cocidas",
  },
  comoSeFabrica: {
    titulo: "Cómo se fabrica",
    pasos: [
      { titulo: "Barro de la zona", texto: "Materia prima natural, seleccionada y preparada en planta." },
      { titulo: "Moldeado", texto: "Cada pieza toma forma con el molde colonial tradicional." },
      { titulo: "Cocción", texto: "Horneado que le da dureza, color y resistencia al tiempo." },
    ],
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de techo terminado. */
    img: "/images/tejas-reposo.png",
    imgLabel: "Foto: techo terminado con tejas coloniales Fantini",
  },
  catalogo: {
    titulo: "Tipos de teja",
    pendiente: "[PENDIENTE: catálogo real de tipos de teja + fotos]",
    // Tarjetas de ejemplo para maquetar (nombres provisionales).
    items: [
      { nombre: "Colonial clásica", descripcion: "[PENDIENTE: descripción real]", imgLabel: "Foto: teja colonial clásica" },
      { nombre: "Colonial reforzada", descripcion: "[PENDIENTE: descripción real]", imgLabel: "Foto: teja colonial reforzada" },
      { nombre: "Media caña", descripcion: "[PENDIENTE: descripción real]", imgLabel: "Foto: teja media caña" },
      { nombre: "Cumbrera", descripcion: "[PENDIENTE: descripción real]", imgLabel: "Foto: pieza de cumbrera" },
    ] satisfies TileItem[],
  },
  caracteristicas: {
    titulo: "Ventajas del cerámico",
    items: [
      { titulo: "Aislación", descripcion: "El barro cocido regula mejor la temperatura del techo. [PENDIENTE: confirmar dato técnico]" },
      { titulo: "Durabilidad", descripcion: "Material estable que no se degrada con el sol ni la lluvia. [PENDIENTE: confirmar]" },
      { titulo: "Estética", descripcion: "El color natural del cerámico mejora con los años." },
      { titulo: "Mantenimiento", descripcion: "Bajo mantenimiento a lo largo de la vida del techo. [PENDIENTE: confirmar]" },
    ] satisfies ValueItem[],
  },
  cta: { titulo: "¿Cuántas tejas necesitás?", subcopy: "Contanos tu proyecto y te pasamos un presupuesto.", cta: { label: "Pedir presupuesto", href: "/contacto" } },
};

/* ------------------------------ CELOSÍAS ---------------------------- */
export const celosias = {
  meta: {
    title: "Celosías cerámicas — dividí ambientes sin obra | Tejas Fantini",
    description:
      "Celosías de cerámica de fabricación propia: una alternativa moderna al Durlock para dividir ambientes con estética y sin obra pesada. Conocé la nueva línea.",
  },
  hero: {
    kicker: "Nuevo · Producto estrella",
    titulo: "Celosías: dividí ambientes sin obra pesada.",
    subcopy:
      "Una alternativa moderna al Durlock. Piezas de cerámica que separan espacios, dejan pasar la luz y suman carácter — con la calidad de siempre.",
    ctaPrimario: { label: "Pedir presupuesto", href: "/contacto" },
    ctaSecundario: { label: "Pedir asesoramiento", href: "/contacto" },
    imgLabel: "Foto grande: celosía cerámica como divisor de ambiente",
    // Imágenes de referencia (banco de imágenes) — reemplazar por fotos reales de producto.
    imagenes: [
      { src: "/images/celosias-reposo.png", alt: "Foto: celosía cerámica como divisor de living" },
      { src: "/images/celosias-referencia.jpg", alt: "Foto: detalle de celosía cerámica instalada" },
    ],
  },
  queEs: {
    titulo: "Qué es una celosía",
    parrafos: [
      "Una celosía es un panel de piezas cerámicas que se combinan para armar un muro calado: divide sin cerrar del todo, deja pasar la luz y el aire, y funciona como elemento decorativo a la vez que estructural.",
      "En vez de levantar una pared o poner Durlock, sumás una superficie de cerámico que respira, con textura y estética propia. [PENDIENTE: ajustar con la descripción real del producto].",
    ],
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de instalación. */
    img: "/images/celosias-reposo.png",
    imgLabel: "Foto: celosía cerámica como divisor de living",
  },
  ventajas: {
    titulo: "Celosía cerámica vs. Durlock",
    pendiente: "[PENDIENTE: specs reales de la comparativa]",
    // Comparativa contrapuesta. Valores provisionales a confirmar.
    filas: [
      { criterio: "Material", celosia: "Cerámico de barro cocido", durlock: "Placa de yeso" },
      { criterio: "Resistencia", celosia: "Alta, estructural [PENDIENTE]", durlock: "Baja a golpes y humedad" },
      { criterio: "Estética", celosia: "Textura y calidez del cerámico", durlock: "Superficie plana a pintar" },
      { criterio: "Mantenimiento", celosia: "Prácticamente nulo [PENDIENTE]", durlock: "Requiere pintura y reparaciones" },
      { criterio: "Luz y ventilación", celosia: "Deja pasar luz y aire", durlock: "Cierra por completo" },
    ],
  },
  usos: {
    titulo: "Dónde se usa",
    items: [
      { nombre: "Divisor de ambientes", descripcion: "Separá espacios sin cerrarlos ni oscurecerlos.", imgLabel: "Foto: celosía dividiendo living y comedor" },
      { nombre: "Exteriores", descripcion: "Galerías, patios y quinchos con sombra y ventilación.", imgLabel: "Foto: celosía en galería exterior" },
      { nombre: "Fachadas", descripcion: "Un frente con textura, privacidad y carácter.", imgLabel: "Foto: fachada con celosía cerámica" },
    ] satisfies TileItem[],
  },
  instalacion: {
    titulo: "Cómo se instala",
    // Acá los marcadores 01/02/03 sí corresponden: es una secuencia real.
    pendiente: "[PENDIENTE: pasos reales de instalación]",
    pasos: [
      { n: "01", titulo: "Base y replanteo", texto: "[PENDIENTE] Se define la ubicación y se prepara la base sobre superficie firme y nivelada." },
      { n: "02", titulo: "Colocación", texto: "[PENDIENTE] Se van montando las piezas cerámicas con el material de asiento indicado." },
      { n: "03", titulo: "Terminación", texto: "[PENDIENTE] Se completa el paño y se dan las terminaciones finales." },
    ],
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de instalación. */
    img: "/images/celosias-referencia.jpg",
    imgLabel: "Foto: detalle de celosía cerámica instalada",
  },
  cta: {
    titulo: "¿Te imaginás una celosía en tu proyecto?",
    subcopy: "Contanos qué querés dividir y te asesoramos con las piezas y la cantidad.",
    cta: { label: "Pedir asesoramiento", href: "/contacto" },
  },
};

/* ------------------------------ CONTACTO ---------------------------- */
export const contacto = {
  meta: {
    title: "Contacto — Pedí tu presupuesto | Tejas Fantini",
    description:
      "Pedí presupuesto o asesoramiento sobre tejas coloniales y celosías cerámicas. Fábrica en Colonia Caroya, Córdoba.",
  },
  hero: {
    kicker: "Contacto",
    titulo: "Pedí tu presupuesto o asesoramiento",
    subcopy: "Completá el formulario o escribinos por WhatsApp. Te respondemos a la brevedad.",
  },
  form: {
    // Estados en la voz del sitio, sin disculpas genéricas.
    enviando: "Enviando…",
    exito: "¡Listo! Recibimos tu consulta y te respondemos a la brevedad.",
    error: "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.",
  },
  datos: {
    titulo: "Datos directos",
    pendiente: "[PENDIENTE: confirmar dirección, teléfono, WhatsApp, horarios y email reales]",
  },
  mapa: {
    imgLabel: "Mapa: ubicación de la fábrica en Colonia Caroya [PENDIENTE: embeber Google Maps con dirección confirmada]",
  },
};

/* ------------------------------- FOOTER ----------------------------- */
export const footer = {
  tagline: "Tejas coloniales cerámicas y celosías. Fabricación propia en Colonia Caroya.",
  legal: `© ${new Date().getFullYear()} Tejas Fantini`,
};
