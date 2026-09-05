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
  /** Etiqueta corta arriba del nombre (ref. secciones tipo SplitStory). */
  kicker?: string;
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
    titulo: "Tejas y Celosías",
    cta: { label: "Ver celosías", href: "/productos/celosias" },
    img: "/images/home-hero.jpg",
    imgLabel: "Foto: textura de celosía cerámica, molde tradicional Fantini",
  },
  lineas: {
    titulo: "Dos líneas de materia y diseño",
    subcopy:
      "El mismo cerámico de fabricación propia, pensado para dos usos distintos. Bajá para descubrir cada línea.",
    items: [
      {
        nombre: "Celosías",
        kicker: "El lanzamiento",
        descripcion: "Divisores cerámicos que separan sin cerrar. Puertas adentro y afuera.",
        imgLabel: "Foto: celosía cerámica dividiendo un ambiente",
        img: "/images/celosias-referencia.jpg",
        imgReposo: "/images/celosias-reposo.png",
        href: "/productos/celosias",
      },
      {
        nombre: "Tejas",
        kicker: "La línea tradicional",
        descripcion: "Tejas coloniales cerámicas de fabricación propia. La cobertura de siempre.",
        imgLabel: "Foto: tejas coloniales apiladas",
        img: "/images/tejas-referencia.jpg",
        imgReposo: "/images/tejas-reposo.png",
        href: "/productos/tejas",
      },
    ] satisfies TileItem[],
  },
  trayectoria: {
    frase: "Más de seis décadas de dedicación a la materia y al diseño.",
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de la fábrica/horno. */
    img: "/images/trayectoria-fondo.jpg",
    imgLabel: "Foto: textura de tejas coloniales de barro cocido",
  },
  pruebaSocial: {
    titulo: "Lo que dicen nuestros clientes",
    // Calificación real de Google (ver site.ts RATING). No fabricar reseñas.
    resumen: "4,6★ en Google · más de 60 opiniones",
    // Reseñas reales de Google, pasadas por el usuario el 2026-09-05 (capturas de pantalla).
    reseñas: [
      { autor: "Marcelo Gomez", texto: "Excelente atención, los mejores precios de la zona." },
      {
        autor: "Juan Manuel Martinez",
        texto:
          "Excelente atención. Fui a comprar solamente 300 tejas y me atendieron como si fuera el mejor cliente que les compra 5000 ladrillos por semana....",
      },
      { autor: "Oscar D'Antona", texto: "Incredible customer service, Kevin was very efficient helpful and polite" },
    ] as { autor: string; texto: string }[],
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
  materiaYDiseno: {
    kicker: "Nueva etapa",
    titulo: "Materia y diseño",
    parrafos: [
      "En Fantini la materia siempre fue el punto de partida: el barro, el horno, el oficio de moldear y cocer una pieza que dure. “Materia y diseño” pone en palabras lo que ya hacíamos, pero mirado desde otro lugar — no alcanza con que una pieza sea resistente, también tiene que aportar carácter a un proyecto.",
      "Por eso esta etapa habla más de cerca con estudios de arquitectura y diseñadores de interiores: quienes piensan el espacio, la luz y la textura como parte del proyecto desde el principio. Las celosías son la expresión más clara de ese cruce entre oficio y diseño — modularidad, ritmo y materialidad cerámica al servicio de la arquitectura.",
    ],
    pendiente: "[PENDIENTE: sumar proyectos y estudios de arquitectura reales que ya trabajaron con Fantini]",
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
  modelos: {
    titulo: "Modelos de celosía",
    subcopy: "Cinco diseños de celosía cerámica, pensados para combinarse entre sí o usarse como pieza única.",
    pendiente: "[PENDIENTE: fotos y ficha técnica real de cada modelo]",
    // Nombres reales del manual de marca — descripciones a confirmar por modelo.
    items: [
      { nombre: "Quadrado", descripcion: "[PENDIENTE: descripción real del modelo]", imgLabel: "Foto: celosía modelo Quadrado" },
      { nombre: "Cobogó", descripcion: "[PENDIENTE: descripción real del modelo]", imgLabel: "Foto: celosía modelo Cobogó" },
      { nombre: "Triángulo", descripcion: "[PENDIENTE: descripción real del modelo]", imgLabel: "Foto: celosía modelo Triángulo" },
      { nombre: "2S", descripcion: "[PENDIENTE: descripción real del modelo]", imgLabel: "Foto: celosía modelo 2S" },
      { nombre: "Lua", descripcion: "[PENDIENTE: descripción real del modelo]", imgLabel: "Foto: celosía modelo Lua" },
    ] satisfies TileItem[],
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
