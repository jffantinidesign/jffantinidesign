/**
 * Fuente única de todo el copy y los datos de contenido del sitio.
 * Ninguna cadena de texto de marca vive en los componentes: se ajusta acá.
 * [PENDIENTE: ...] marca datos que faltan confirmar con el cliente.
 * Copy en borrador de trabajo — no fabricar reseñas, testimonios ni specs.
 */

import { TRAYECTORIA_ANIOS } from "@/lib/site";

export type Ratio = "16/9" | "4/3" | "1/1" | "3/4" | "3/1";

/** CTA único de todo el sitio: un solo botón que lleva al formulario de contacto. */
export const ctaPresupuesto = {
  label: "Solicitá tu presupuesto o asesoramiento",
  href: "/contacto#form",
} as const;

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

export interface ImageItem {
  src: string;
  alt: string;
  /** Encuadre en mobile (object-position) cuando la imagen se recorta a
   *  vertical en un hero a pantalla completa — ej. "15% 50%" si la celosía
   *  está a la izquierda del render. Por defecto, centro. */
  posMobile?: string;
}

/** Fila de ficha técnica (campo → valor). */
export interface FichaItem {
  campo: string;
  valor: string;
}

/** Modelo de celosía con página propia en /productos/celosias/[slug]. */
export interface ModeloCelosia extends TileItem {
  slug: string;
  href: string;
  img: string;
  imgReposo: string;
  /** Origen de la forma (texto del cliente). */
  origen: string;
  /** El modelo aplicado en el espacio (texto del cliente). */
  espacio: string;
  ficha: FichaItem[];
  /** Renders de aplicación — galería grande de la página del modelo. */
  renders: ImageItem[];
}

/* ------------------------------ INICIO ------------------------------ */
export const home = {
  meta: {
    title: `${"Tejas Fantini"} — Tejas cerámicas y celosías | Colonia Caroya`,
    description:
      "Fábrica de tejas cerámicas con más de 70 años de oficio en Colonia Caroya, Córdoba. Fabricación propia. Conocé nuestras tejas y la nueva línea de celosías.",
  },
  hero: {
    titulo: "Tejas y Celosías",
    cta: { label: "Ver la galería", href: "/productos" },
    // Slideshow a pantalla completa (3 imágenes con fundido).
    // Renders de celosía (Quadrado primero, elegido por el cliente).
    imagenes: [
      { src: "/images/renders/quadrado-1.jpg", alt: "Baño con celosía Quadrado frente a un patio verde" },
      { src: "/images/renders/art-deco-1.jpg", alt: "Living con un muro divisor de celosía Art Deco de piso a techo", posMobile: "10% 50%" },
      { src: "/images/renders/prisma-2.jpg", alt: "Balcón de celosía Prisma con una persona asomada" },
    ] satisfies ImageItem[],
  },
  lineas: {
    titulo: "Dos líneas de materia y diseño",
    subcopy:
      "El mismo cerámico de fabricación propia, pensado para dos usos distintos. Bajá para descubrir cada línea.",
    items: [
      {
        nombre: "Celosías",
        descripcion: "Divisores cerámicos que separan sin cerrar. Puertas adentro y afuera.",
        imgLabel: "Celosías cerámicas Fantini aplicadas en interiores y balcones",
        img: "/images/renders/prisma-2.jpg",
        imgReposo: "/images/renders/quadrado-2.jpg",
        href: "/productos/celosias",
      },
      {
        nombre: "Tejas",
        descripcion: "Tejas cerámicas de fabricación propia, en dos modelos: Colonial y Caribe.",
        imgLabel: "Foto: tejas cerámicas apiladas",
        img: "/images/tejas-referencia.jpg",
        imgReposo: "/images/tejas-reposo.png",
        href: "/productos/tejas",
      },
    ] satisfies TileItem[],
  },
  trayectoria: {
    frase: "Más de siete décadas transformando la materia.",
    /** Render de celosía de fondo (fijo al scrollear, con velo oscuro). */
    img: "/images/renders/prisma-3.jpg",
    imgLabel: "Detalle de balcones con celosía Prisma",
  },
  // Conceptos de la marca (antes en Nosotros). Reemplazan a las reseñas; la
  // calificación de Google queda como línea chica en el CTA final.
  conceptos: {
    titulo: "Conceptos que valoramos",
    /** Render de fondo de la banda de conceptos (visible, con velo oscuro). */
    img: "/images/renders/trama-4.jpg",
    items: [
      {
        titulo: "Wabi-sabi",
        descripcion: "La belleza de lo natural e imperfecto: el barro cocido, sus texturas y el paso del tiempo como valor, no como defecto.",
      },
      {
        titulo: "Diseño lento",
        descripcion: "Piezas pensadas para durar, con calidad y oficio por encima de la moda. Diseñar con intención, sin apuro.",
      },
      {
        titulo: "Biofilia",
        descripcion: "Como una planta, la celosía deja pasar la luz y el aire. Suma textura, ritmo y vida a los espacios que habitamos.",
      },
    ] satisfies ValueItem[],
  },
  ctaFinal: {
    titulo: "Contanos tu proyecto",
    subcopy: "Te pasamos un presupuesto o te asesoramos, como te quede mejor.",
    // Calificación real de Google (ver site.ts RATING). No fabricar reseñas.
    rating: "4,6★ en Google · más de 60 opiniones",
    cta: ctaPresupuesto,
  },
};

/* ----------------------------- NOSOTROS ----------------------------- */
export const nosotros = {
  meta: {
    title: "Nuestra historia — Tejas Fantini",
    description:
      "Más de 70 años fabricando tejas cerámicas en Colonia Caroya, Córdoba. La historia de un oficio de familia.",
  },
  hero: {
    kicker: "Nosotros",
    titulo: "Nuestra historia",
    subcopy: `Más de ${TRAYECTORIA_ANIOS} años haciendo tejas cerámicas en Colonia Caroya.`,
    /** Imagen de fondo del hero (foto real de teja colonial). */
    img: "/images/teja-colonial-2.jpg",
  },
  manifiesto: {
    cita: "El oficio no se apura: el barro tiene sus tiempos y nosotros los respetamos.",
    // Un solo texto "quiénes somos": la historia desde 1955 y la nueva etapa
    // Materia y diseño (antes eran dos secciones).
    parrafos: [
      "Somos una fábrica de familia en Colonia Caroya. Desde 1955 —hace más de setenta años— trabajamos el barro con el mismo oficio: moldear y cocer piezas de cerámica que aguanten el tiempo y le den carácter a cada techo.",
      "Con los años sumamos oficio, máquinas y una línea hermana de ladrillos cerámicos. Hoy abrimos una nueva etapa, Materia y diseño: la materia sigue siendo el punto de partida, pero no alcanza con que una pieza sea resistente — también tiene que aportarle carácter a un proyecto.",
      "Por eso trabajamos cada vez más cerca de estudios de arquitectura y diseñadores de interiores, y sumamos las celosías: el mismo barro cocido, llevado a los espacios que habitamos.",
    ],
    /** Foto histórica real de la familia Fantini (vertical). */
    img: "/images/nosotros-historica.webp",
    imgLabel: "Foto histórica en blanco y negro: la familia Fantini reunida al pie de la chimenea de ladrillo del horno",
    /** Epígrafe chico debajo de la historia. [PENDIENTE: confirmar año/lugar de la foto] */
    imgCaption: "Archivo familiar Fantini — Colonia Caroya",
  },
  hitos: {
    titulo: "Hitos",
    // [PENDIENTE: fechas y datos reales]. Si no hay datos verificables, esta
    // sección queda oculta hasta confirmarlos con el cliente.
    pendiente: "[PENDIENTE: línea de tiempo con hitos reales — dejar oculta hasta tener datos]",
    items: [] as { año: string; texto: string }[],
  },
  cta: { titulo: "¿Arrancamos tu proyecto?", cta: ctaPresupuesto },
};

/* -------------------------- PRODUCTOS (HUB) ------------------------- */
export const productosHub = {
  meta: {
    title: "Galería virtual — Celosías y Tejas | Tejas Fantini",
    description:
      "Un espacio de inspiración con cada modelo de celosía cerámica aplicado en interiores, exteriores y fachadas, y nuestras tejas de fabricación propia.",
  },
  hero: {
    kicker: "Productos",
    titulo: "Galería virtual",
    subcopy: "Un espacio de inspiración. Deslizá las fotos y tocá el modelo que te guste para ver todas sus imágenes.",
  },
  celosiasBloque: {
    nombre: "Celosías",
    descripcion: "Divisores de ambiente de cerámica: separan sin cerrar, con la calidez del barro cocido.",
    imgLabel: "Living con un muro divisor de celosía Art Deco de piso a techo",
    img: "/images/renders/art-deco-1.jpg",
    href: "/productos/celosias",
    cta: "Ver celosías",
  },
  tejas: {
    nombre: "Tejas",
    descripcion:
      "Tejas cerámicas de fabricación propia, modelos Colonial y Caribe. La línea de siempre, con la calidad de siempre.",
    imgLabel: "Techo terminado con tejas coloniales Fantini",
    // Imagen de referencia (banco de imágenes) — reemplazar por foto real de producto.
    img: "/images/teja-techo.png",
    href: "/productos/tejas",
    cta: "Ver tejas",
  },
};

/* ------------------------------- TEJAS ------------------------------ */
export const tejas = {
  meta: {
    title: "Tejas cerámicas — Colonial y Caribe | Tejas Fantini",
    description:
      "Tejas de cerámica de fabricación propia en Colonia Caroya, modelos Colonial y Caribe. Resistentes, estéticas y pensadas para durar. Pedí tu presupuesto.",
  },
  hero: {
    kicker: "Línea tradicional",
    titulo: "Tejas",
    subcopy:
      "La teja de siempre, hecha como corresponde. Cerámico de barro cocido para techos que duran generaciones.",
    disponibilidad: "Fabricación propia · consultá plazos y cantidades",
    cta: ctaPresupuesto,
    imgLabel: "Foto: primer plano de teja cerámica Fantini",
    // Fotos reales de techos de teja colonial — mismo criterio de galería que
    // Celosías (contexto + detalle + textura + materia prima), con las 5
    // fotos reales disponibles del banco de imágenes.
    imagenes: [
      { src: "/images/teja-colonial-2.jpg", alt: "Techo de tejas coloniales con chimenea de ladrillo" },
      { src: "/images/teja-colonial-1.jpg", alt: "Techo de tejas coloniales cerámicas contra un cielo despejado" },
      { src: "/images/tejas-reposo.png", alt: "Techo terminado con tejas coloniales Fantini" },
      { src: "/images/teja-techo.png", alt: "Detalle de la textura de las tejas coloniales cerámicas" },
      { src: "/images/tejas-referencia.jpg", alt: "Pila de tejas coloniales recién cocidas" },
    ],
  },
  descripcion: {
    titulo: "Las tejas de Fantini",
    parrafos: [
      "Nuestras tejas se fabrican con barro de la zona, moldeado y cocido en nuestra planta de Colonia Caroya. El resultado es una pieza resistente, estable y con esa estética cálida que solo da el cerámico.",
      "Hoy elegir teja es una decisión estética que sigue siendo tan funcional como siempre: la cobertura de la arquitectura de siempre, con el carácter del barro cocido.",
      "[PENDIENTE: completar con datos reales de proceso, medidas y rendimiento por m².]",
    ],
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de planta. */
    img: "/images/tejas-referencia.jpg",
    imgLabel: "Foto: pila de tejas cerámicas recién cocidas",
  },
  // Modelos de teja (tarjetas). Caribe todavía sin foto ni ficha: la tarjeta
  // muestra un panel de marca hasta que llegue la foto (agregar `img`).
  modelos: {
    titulo: "Modelos",
    subcopy: "Dos modelos de teja cerámica, con el mismo barro y la misma cocción.",
    items: [
      {
        nombre: "Colonial",
        descripcion: "La teja curva de siempre, también llamada muslera o lomada: canal y cobija que se alternan para un techo de líneas suaves.",
        img: "/images/tejas-referencia.jpg",
        imgLabel: "Pila de tejas coloniales recién cocidas",
      },
      {
        nombre: "Caribe",
        descripcion: "El nuevo modelo de la línea de tejas Fantini. Consultanos medidas, colores y disponibilidad.",
        etiqueta: "Nuevo",
        imgLabel: "Teja cerámica modelo Caribe",
      },
    ] as { nombre: string; descripcion: string; img?: string; imgLabel: string; etiqueta?: string }[],
  },
  comoSeFabrica: {
    titulo: "Cómo se fabrica",
    pasos: [
      { titulo: "Barro de la zona", texto: "Materia prima natural, seleccionada y preparada en planta." },
      { titulo: "Moldeado", texto: "Cada pieza toma forma en el molde de su modelo." },
      { titulo: "Cocción", texto: "Horneado que le da dureza, color y resistencia al tiempo." },
    ],
    img: "/images/teja-techo.png",
    imgLabel: "Detalle de la textura de las tejas cerámicas recién cocidas",
  },
  caracteristicas: {
    titulo: "Ventajas del cerámico",
    subcopy: "Propiedades del barro cocido como material de cubierta — no del producto Fantini en particular.",
    items: [
      {
        titulo: "Aislación térmica",
        descripcion:
          "El barro cocido tiene alta inercia térmica: retiene el calor en invierno y demora el ingreso de calor en verano, ayudando a mantener una temperatura más estable adentro.",
      },
      {
        titulo: "Durabilidad",
        descripcion:
          "Resiste lluvia, viento, granizo y sol sin perder integridad. Hay techos de teja cerámica en pie desde hace más de un siglo: un material pensado para durar generaciones.",
      },
      {
        titulo: "Resistencia al fuego",
        descripcion: "Es un material incombustible: no arde, no propaga la llama ni libera humo ni gases tóxicos.",
      },
      {
        titulo: "Estética que dura",
        descripcion:
          "El color de la arcilla cocida es parte de la pieza, no una pintura: no se descascara ni se decolora con el sol, y gana carácter con el tiempo.",
      },
      {
        titulo: "Bajo mantenimiento",
        descripcion:
          "No hay que pintarlo ni sellarlo. Si una pieza se rompe, se reemplaza sola, sin tocar el resto del techo.",
      },
      {
        titulo: "Material natural",
        descripcion: "Es barro, agua y fuego: un material 100% natural y reciclable, sin componentes sintéticos.",
      },
    ] satisfies ValueItem[],
  },
  ficha: {
    titulo: "Ficha técnica · Teja Colonial",
    pendiente: "[PENDIENTE: pendiente mínima y variantes de color]",
    items: [
      { campo: "Material", valor: "Cerámico de barro cocido" },
      { campo: "Modelo", valor: "Colonial" },
      { campo: "Medidas de la pieza", valor: "20 × 44 cm" },
      { campo: "Peso por pieza", valor: "1,8 kg" },
      { campo: "Piezas por m²", valor: "25" },
      { campo: "Peso por m²", valor: "45 kg" },
      { campo: "Largo útil", valor: "36 cm" },
      // El catálogo dice "35 % (ángulo 10°)": 35 % son ~19°. Confirmar con el cliente.
      { campo: "Pendiente mínima de techo", valor: "[PENDIENTE: 35 % o 10°]" },
      { campo: "Color", valor: "Natural del barro cocido [PENDIENTE: confirmar variantes]" },
    ] satisfies FichaItem[],
  },
  galeria: {
    titulo: "Galería",
    // [PENDIENTE: renders / fotos de obras con tejas Fantini]
    imagenes: [
      { src: "/images/teja-colonial-1.jpg", alt: "Techo de tejas coloniales cerámicas contra un cielo despejado" },
      { src: "/images/teja-colonial-2.jpg", alt: "Techo de tejas coloniales con chimenea de ladrillo" },
      { src: "/images/tejas-reposo.png", alt: "Techo terminado con tejas coloniales Fantini" },
    ] satisfies ImageItem[],
  },
  cta: { titulo: "¿Cuántas tejas necesitás?", subcopy: "Contanos tu proyecto y te pasamos un presupuesto.", cta: ctaPresupuesto },
};

/* ------------------------------ CELOSÍAS ---------------------------- */
export const celosias = {
  meta: {
    title: "Celosías cerámicas — dividí ambientes sin obra | Tejas Fantini",
    description:
      "Celosías de cerámica de fabricación propia para dividir ambientes sin cerrarlos: dejan pasar la luz y el aire, con la textura del barro cocido. Conocé los cinco modelos.",
  },
  hero: {
    kicker: "Celosías",
    titulo: "Celosías.",
    subcopy: "Dividen el espacio sin cerrarlo: dejan pasar la luz, el aire y el diseño.",
    cta: ctaPresupuesto,
    imgLabel: "Foto grande: celosía cerámica como divisor de ambiente",
    // Un render de cada modelo.
    imagenes: [
      { src: "/images/renders/lua-1.jpg", alt: "Comedor con balcón de celosía Lua al atardecer", posMobile: "6% 50%" },
      { src: "/images/renders/quadrado-1.jpg", alt: "Baño con celosía Quadrado frente a un patio verde" },
      { src: "/images/renders/art-deco-1.jpg", alt: "Living con un muro divisor de celosía Art Deco de piso a techo", posMobile: "10% 50%" },
      { src: "/images/renders/prisma-1.jpg", alt: "Edificio con balcones de celosía Prisma al atardecer" },
      { src: "/images/renders/trama-1.jpg", alt: "Barra de bar revestida en celosía Trama" },
      { src: "/images/renders/lua-2.jpg", alt: "Dormitorio con la luz atravesando un paño de celosía Lua", posMobile: "8% 50%" },
    ],
  },
  queEs: {
    titulo: "Qué es una celosía",
    parrafos: [
      "Una celosía es un muro calado: piezas cerámicas que se combinan para dividir sin cerrar del todo. Deja pasar la luz y el aire, y funciona como elemento decorativo y estructural a la vez.",
      "En vez de levantar una pared, sumás una superficie de cerámico que respira, con textura, ritmo y estética propia. Resuelve un problema de espacio de una manera que, además, es linda — y ahí está la idea: la estética también es función.",
    ],
    img: "/images/renders/quadrado-2.jpg",
    imgLabel: "Recepción con un divisor de celosía Quadrado",
  },
  // "La estética es la función" (antes en Nosotros), en el lugar de la vieja
  // comparativa con otros materiales.
  estetica: {
    kicker: "Nuestra mirada",
    titulo: "La estética es la función",
    intro:
      "Hace veinte años elegir teja era lo más normal; hoy es una decisión estética que sigue siendo tan funcional como siempre. Con la celosía pasa algo parecido: resuelve un problema de espacio de una manera que, además, es linda. Trabajamos con esa idea en la cabeza — la forma y la materia también cumplen una función.",
    /** Render de celosía Lua (dormitorio). */
    img: "/images/renders/lua-2.jpg",
    imgLabel: "Dormitorio con la luz atravesando un paño de celosía Lua",
  },
  modelos: {
    titulo: "Modelos de celosía",
    subcopy: "Cinco diseños de celosía cerámica, pensados para combinarse entre sí o usarse como pieza única. Cada patrón es otra forma de la luz.",
    // Nombres reales del manual de marca. Ilustraciones oficiales de la marca
    // (Recursos/Ilustraciones → public/brand/celosias) como estado de reposo;
    // al pasar el cursor se revela la foto real del producto (Recursos/Ilustraciones/PNG
    // → public/images). Nombres, textos y ficha técnica del catálogo 2026
    // (Triángulo → Prisma, Cobogó → Art Deco, 2S → Trama; redirects en next.config).
    // Cada modelo tiene página propia (/productos/celosias/[slug]) con
    // origen, espacio, ficha técnica y galería de renders. Los renders arrancan con
    // renders de aplicación del modelo (el primero es el hero de la página).
    // Renders: D:\Clientes\Fantini (01 Lua, 02 Quadrado, 03 Prisma, 04 Art Deco, 05 Trama).
    items: [
      {
        slug: "quadrado",
        href: "/productos/celosias/quadrado",
        nombre: "Quadrado",
        descripcion: "El cuadrado, la forma más honesta de la arquitectura.",
        imgReposo: "/brand/celosias/celosia-quadrado-hueso.svg",
        img: "/images/celosias/fantini-celosia-quadrado.webp",
        imgLabel: "Foto de la celosía modelo Quadrado",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "El cuadrado, la forma más honesta de la arquitectura. Sin ornamento, sin gesto de más: módulo, ritmo y proporción. La base de la que parte toda grilla.",
        espacio: "QUADRADO nos invita a explorar nuevas formas de dividir y conectar los espacios, entendiendo que la privacidad también puede construirse a través de la luz. Su geometría simple y repetitiva genera un límite permeable que permite conservar la intimidad sin perder la continuidad visual ni la relación entre los ambientes. Nos interesa cómo su trama deja entrever lo que sucede del otro lado, permitiendo que la luz natural atraviese el material y dibuje sombras que acompañan la espacialidad.",
        // Ficha técnica real del catálogo 2026.
        ficha: [
          { campo: "Material", valor: "Cerámico de barro cocido" },
          { campo: "Ancho × alto", valor: "240 × 120 mm" },
          { campo: "Profundidad", valor: "80 mm" },
          { campo: "Peso promedio", valor: "1,79 kg" },
        ],
        renders: [
          { src: "/images/renders/quadrado-1.jpg", alt: "Baño con celosía Quadrado frente a un patio verde" },
          { src: "/images/renders/quadrado-2.jpg", alt: "Recepción con un divisor de celosía Quadrado" },
          { src: "/images/renders/quadrado-3.jpg", alt: "Baño integrado con ventana de celosía Quadrado" },
          { src: "/images/renders/quadrado-4.jpg", alt: "Vanitory con las sombras de la celosía Quadrado" },
          { src: "/images/renders/quadrado-5.jpg", alt: "Dormitorio con un cabecero calado de celosía Quadrado" },
          { src: "/images/renders/quadrado-6.jpg", alt: "Detalle de celosía Quadrado con plantas" },
          { src: "/images/renders/quadrado-7.jpg", alt: "Dormitorio con un paño de celosía Quadrado iluminado detrás de la cama" },
          { src: "/images/renders/quadrado-8.jpg", alt: "Baño con ventana a un patio cerrado con celosía Quadrado" },
        ],
      },
      {
        slug: "art-deco",
        href: "/productos/celosias/art-deco",
        nombre: "Art Deco",
        descripcion: "Un sol que irradia desde el centro, encerrado en geometría pura.",
        imgReposo: "/brand/celosias/celosia-art-deco-hueso.svg",
        img: "/images/celosias/fantini-celosia-art-deco.webp",
        imgLabel: "Foto de la celosía modelo Art Deco",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "Un sol que irradia desde el centro, encerrado en geometría pura. Es el gesto más reconocible del Art Deco, el estilo que marcó la arquitectura y el diseño de los años 1920 y 1930.",
        espacio: "Pensamos la celosía ART DECO como una forma de conectar los espacios, manteniendo cierta independencia entre ellos. En este caso, acompaña la transición entre el hall de ingreso y el living, dejando pasar la luz y permitiendo descubrir lo que sucede del otro lado. Su geometría y la calidez del material le dan personalidad al ambiente, recuperando algo de la esencia de una época y llevándola a una forma más actual de habitar.",
        // Ficha técnica real del catálogo 2026.
        ficha: [
          { campo: "Material", valor: "Cerámico de barro cocido" },
          { campo: "Ancho × alto", valor: "120 × 120 mm" },
          { campo: "Profundidad", valor: "90 mm" },
          { campo: "Peso promedio", valor: "1,27 kg" },
        ],
        renders: [
          { src: "/images/renders/art-deco-1.jpg", alt: "Living con un muro divisor de celosía Art Deco de piso a techo" },
          { src: "/images/renders/art-deco-2.jpg", alt: "Recepción de oficinas con celosía Art Deco detrás del mostrador" },
          { src: "/images/renders/art-deco-3.jpg", alt: "Ingreso con puerta de madera flanqueada por celosía Art Deco" },
          { src: "/images/renders/art-deco-4.jpg", alt: "Paño de celosía Art Deco bañado por la luz cenital" },
          { src: "/images/renders/art-deco-5.jpg", alt: "Hall de ingreso con celosía Art Deco en primer plano" },
        ],
      },
      {
        slug: "prisma",
        href: "/productos/celosias/prisma",
        nombre: "Prisma",
        descripcion: "Triángulos que se alternan, como las caras de un prisma.",
        imgReposo: "/brand/celosias/celosia-prisma-hueso.svg",
        img: "/images/celosias/fantini-celosia-prisma.webp",
        imgLabel: "Foto de la celosía modelo Prisma",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "Triángulos que se alternan, como las caras de un prisma. Una forma pura que, igual que el cristal, transforma la luz que la atraviesa.",
        espacio: "PRISMA nos invita a pensar la arquitectura desde la experiencia de habitar, desde las sensaciones que puede despertar un material en relación con su entorno. En medio del movimiento de la ciudad, su trama construye una nueva manera de mirar hacia afuera, dejando que la luz atraviese los espacios, dibuje sombras y transforme las atmósferas a lo largo del día. Su ritmo y su color aportan calidez al paisaje urbano, mientras su geometría resuelve la fachada integrando protección solar, baranda e identidad arquitectónica en un mismo gesto. Una envolvente que nos permite explorar cómo un mismo elemento puede transformar nuestra forma de percibir, sentir y vivir la ciudad.",
        // Ficha técnica real del catálogo 2026.
        ficha: [
          { campo: "Material", valor: "Cerámico de barro cocido" },
          { campo: "Ancho × alto", valor: "120 × 180 mm" },
          { campo: "Profundidad", valor: "90 mm" },
          { campo: "Peso promedio", valor: "1,765 kg" },
        ],
        renders: [
          { src: "/images/renders/prisma-1.jpg", alt: "Edificio con balcones de celosía Prisma al atardecer" },
          { src: "/images/renders/prisma-2.jpg", alt: "Balcón de celosía Prisma con una persona asomada" },
          { src: "/images/renders/prisma-3.jpg", alt: "Detalle de balcones con celosía Prisma" },
          { src: "/images/renders/prisma-4.jpg", alt: "Balcones de celosía Prisma iluminados al anochecer" },
          { src: "/images/renders/prisma-5.jpg", alt: "Fachada con paños de celosía Prisma" },
          { src: "/images/renders/prisma-6.jpg", alt: "Edificio de celosía Prisma visto desde la vereda" },
        ],
      },
      {
        slug: "trama",
        href: "/productos/celosias/trama",
        nombre: "Trama",
        descripcion: "Una trama orgánica de líneas libres, inspirada en los patrones de la naturaleza.",
        imgReposo: "/brand/celosias/celosia-trama-hueso.svg",
        img: "/images/celosias/fantini-celosia-trama.webp",
        imgLabel: "Foto de la celosía modelo Trama",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "Inspirada en los patrones de la naturaleza: una trama orgánica de líneas libres que se encuentran como ramas, grietas o nervaduras, formando una pieza única.",
        espacio: "En este espacio, la celosía se convierte en parte del diseño de la barra, acompañando sus curvas y aportando una textura que le da identidad al lugar. Su geometría orgánica, inspirada en las formas de la naturaleza, genera un juego de luces y profundidades que cambia según desde dónde se la mire. Nos interesa cómo un material puede adaptarse a distintas superficies y dialogar con otros elementos, como la madera, el bronce y la iluminación, construyendo una atmósfera con personalidad propia.",
        // Ficha técnica real del catálogo 2026.
        ficha: [
          { campo: "Material", valor: "Cerámico de barro cocido" },
          { campo: "Ancho × alto", valor: "120 × 120 mm" },
          { campo: "Profundidad", valor: "90 mm" },
          { campo: "Peso promedio", valor: "1,33 kg" },
        ],
        renders: [
          { src: "/images/renders/trama-1.jpg", alt: "Barra de bar revestida en celosía Trama" },
          { src: "/images/renders/trama-2.jpg", alt: "Fachada de local comercial con celosía Trama" },
          { src: "/images/renders/trama-3.jpg", alt: "Barra de bar curva con frente de celosía Trama" },
          { src: "/images/renders/trama-4.jpg", alt: "Bar con barra de celosía Trama y vista al ingreso" },
          { src: "/images/renders/trama-5.jpg", alt: "Detalle de la barra de celosía Trama" },
          { src: "/images/renders/trama-6.jpg", alt: "Fachada de celosía Trama con terraza" },
        ],
      },
      {
        slug: "lua",
        href: "/productos/celosias/lua",
        nombre: "Lua",
        descripcion: "Las fases de la luna, de la creciente a la llena, en una sola pieza.",
        imgReposo: "/brand/celosias/celosia-lua-hueso.svg",
        img: "/images/celosias/fantini-celosia-lua.webp",
        imgLabel: "Foto de la celosía modelo Lua",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "Las fases de la luna, de la creciente a la llena, en una sola pieza. Un ciclo completo hecho geometría, heredero de los cobogós que el modernismo brasileño convirtió en arquitectura.",
        espacio: "LUA nos invita a pensar el dormitorio desde las sensaciones que despierta la luz natural. Su geometría, inspirada en las fases de la luna, permite que el sol atraviese el espacio dibujando formas que se proyectan sobre las paredes, el piso y los objetos cotidianos. Nos interesa cómo esa luz va transformando la atmósfera a lo largo del día, haciendo visible el paso del tiempo y generando distintas maneras de percibir un mismo lugar. LUA se convierte así en parte de la experiencia de habitar, aportando intimidad, calidez y una relación más sensible con la luz y sus movimientos.",
        // Ficha técnica real del catálogo 2026.
        ficha: [
          { campo: "Material", valor: "Cerámico de barro cocido" },
          { campo: "Ancho × alto", valor: "240 × 120 mm" },
          { campo: "Profundidad", valor: "80 mm" },
          { campo: "Peso promedio", valor: "1,80 kg" },
        ],
        renders: [
          { src: "/images/renders/lua-1.jpg", alt: "Comedor con balcón de celosía Lua al atardecer" },
          { src: "/images/renders/lua-2.jpg", alt: "Dormitorio con la luz atravesando un paño de celosía Lua" },
          { src: "/images/renders/lua-3.jpg", alt: "Balcón de celosía Lua visto desde afuera, con el comedor iluminado" },
          { src: "/images/renders/lua-4.jpg", alt: "Comedor con la sombra de la celosía Lua sobre el muro de ladrillo" },
          { src: "/images/renders/lua-5.jpg", alt: "Dormitorio con la trama de sombras de la celosía Lua" },
          { src: "/images/renders/lua-6.jpg", alt: "Fachada con balcones de celosía Lua en dos niveles" },
          { src: "/images/renders/lua-7.jpg", alt: "Balcón de celosía Lua en la fachada del edificio" },
          { src: "/images/renders/lua-8.jpg", alt: "Dormitorio de hormigón con la trama de sombras de un paño de celosía Lua" },
        ],
      },
    ] satisfies ModeloCelosia[],
  },
  usos: {
    titulo: "Dónde se usa",
    // Selector por categoría + galería grande (UsosGallery), con renders de
    // los distintos modelos aplicados en cada tipo de espacio.
    categorias: [
      {
        nombre: "Interiores",
        descripcion: "Separá espacios sin cerrarlos ni oscurecerlos.",
        imagenes: [
          { src: "/images/renders/art-deco-1.jpg", alt: "Living con un muro divisor de celosía Art Deco de piso a techo" },
          { src: "/images/renders/quadrado-2.jpg", alt: "Recepción con un divisor de celosía Quadrado" },
          { src: "/images/renders/lua-2.jpg", alt: "Dormitorio con la luz atravesando un paño de celosía Lua" },
          { src: "/images/renders/quadrado-3.jpg", alt: "Baño integrado con ventana de celosía Quadrado" },
          { src: "/images/renders/art-deco-2.jpg", alt: "Recepción de oficinas con celosía Art Deco detrás del mostrador" },
          { src: "/images/renders/lua-1.jpg", alt: "Comedor con balcón de celosía Lua al atardecer" },
          { src: "/images/renders/trama-1.jpg", alt: "Barra de bar revestida en celosía Trama" },
          { src: "/images/renders/lua-4.jpg", alt: "Comedor con la sombra de la celosía Lua sobre el muro de ladrillo" },
          { src: "/images/renders/quadrado-4.jpg", alt: "Vanitory con las sombras de la celosía Quadrado" },
          { src: "/images/renders/art-deco-4.jpg", alt: "Paño de celosía Art Deco bañado por la luz cenital" },
          { src: "/images/renders/lua-5.jpg", alt: "Dormitorio con la trama de sombras de la celosía Lua" },
          { src: "/images/renders/trama-3.jpg", alt: "Barra de bar curva con frente de celosía Trama" },
          { src: "/images/renders/quadrado-5.jpg", alt: "Dormitorio con un cabecero calado de celosía Quadrado" },
          { src: "/images/renders/art-deco-5.jpg", alt: "Hall de ingreso con celosía Art Deco en primer plano" },
          { src: "/images/renders/trama-4.jpg", alt: "Bar con barra de celosía Trama y vista al ingreso" },
          { src: "/images/renders/lua-8.jpg", alt: "Dormitorio de hormigón con la trama de sombras de un paño de celosía Lua" },
          { src: "/images/renders/quadrado-7.jpg", alt: "Dormitorio con un paño de celosía Quadrado iluminado detrás de la cama" },
        ],
      },
      {
        nombre: "Exteriores",
        descripcion: "Galerías, patios y quinchos con sombra y ventilación.",
        imagenes: [
          { src: "/images/renders/lua-3.jpg", alt: "Balcón de celosía Lua visto desde afuera, con el comedor iluminado" },
          { src: "/images/renders/prisma-2.jpg", alt: "Balcón de celosía Prisma con una persona asomada" },
          { src: "/images/renders/quadrado-1.jpg", alt: "Baño con celosía Quadrado frente a un patio verde" },
          { src: "/images/renders/trama-6.jpg", alt: "Fachada de celosía Trama con terraza" },
          { src: "/images/renders/lua-6.jpg", alt: "Fachada con balcones de celosía Lua en dos niveles" },
          { src: "/images/renders/quadrado-6.jpg", alt: "Detalle de celosía Quadrado con plantas" },
          { src: "/images/renders/art-deco-3.jpg", alt: "Ingreso con puerta de madera flanqueada por celosía Art Deco" },
          { src: "/images/renders/prisma-3.jpg", alt: "Detalle de balcones con celosía Prisma" },
          { src: "/images/renders/quadrado-8.jpg", alt: "Baño con ventana a un patio cerrado con celosía Quadrado" },
          { src: "/images/renders/lua-7.jpg", alt: "Balcón de celosía Lua en la fachada del edificio" },
          { src: "/images/renders/prisma-4.jpg", alt: "Balcones de celosía Prisma iluminados al anochecer" },
          { src: "/images/renders/quadrado-3.jpg", alt: "Baño integrado con ventana de celosía Quadrado" },
          { src: "/images/renders/trama-2.jpg", alt: "Fachada de local comercial con celosía Trama" },
          { src: "/images/renders/lua-1.jpg", alt: "Comedor con balcón de celosía Lua al atardecer" },
        ],
      },
      {
        nombre: "Fachadas",
        descripcion: "Un frente con textura, privacidad y carácter.",
        imagenes: [
          { src: "/images/renders/prisma-1.jpg", alt: "Edificio con balcones de celosía Prisma al atardecer" },
          { src: "/images/renders/trama-2.jpg", alt: "Fachada de local comercial con celosía Trama" },
          { src: "/images/renders/prisma-5.jpg", alt: "Fachada con paños de celosía Prisma" },
          { src: "/images/renders/prisma-4.jpg", alt: "Balcones de celosía Prisma iluminados al anochecer" },
          { src: "/images/renders/lua-6.jpg", alt: "Fachada con balcones de celosía Lua en dos niveles" },
          { src: "/images/renders/prisma-6.jpg", alt: "Edificio de celosía Prisma visto desde la vereda" },
          { src: "/images/renders/trama-6.jpg", alt: "Fachada de celosía Trama con terraza" },
          { src: "/images/renders/lua-7.jpg", alt: "Balcón de celosía Lua en la fachada del edificio" },
          { src: "/images/renders/prisma-3.jpg", alt: "Detalle de balcones con celosía Prisma" },
          { src: "/images/renders/lua-3.jpg", alt: "Balcón de celosía Lua visto desde afuera, con el comedor iluminado" },
          { src: "/images/renders/prisma-2.jpg", alt: "Balcón de celosía Prisma con una persona asomada" },
        ],
      },
    ],
  },
  cta: {
    titulo: "¿Te imaginás una celosía en tu proyecto?",
    subcopy: "Contanos qué querés dividir y te asesoramos con las piezas y la cantidad.",
    cta: ctaPresupuesto,
  },
};

/** Modelo de celosía por slug (páginas /productos/celosias/[modelo]). */
export function getModelo(slug: string): ModeloCelosia | undefined {
  return celosias.modelos.items.find((m) => m.slug === slug);
}

/* ------------------------------ CONTACTO ---------------------------- */
export const contacto = {
  meta: {
    title: "Contacto — Pedí tu presupuesto | Tejas Fantini",
    description:
      "Pedí presupuesto o asesoramiento sobre tejas y celosías cerámicas. Fábrica en Colonia Caroya, Córdoba.",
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
    pendiente: "[PENDIENTE: confirmar teléfono, WhatsApp, horarios y email reales]",
  },
  mapa: {
    titulo: "Cómo llegar",
    imgLabel: "Mapa: ubicación de la fábrica en Colonia Caroya",
  },
};

/* ------------------------- MANUAL DE COLOCACIÓN -------------------- */
export interface SistemaColocacion {
  id: string;
  nombre: string;
  img: string;
  imgLabel: string;
  /** Capas del techo, de abajo hacia arriba (coinciden con los números de la imagen). */
  capas: string[];
}

export const manual = {
  meta: {
    title: "Manual de colocación — Tejas y celosías | Tejas Fantini",
    description:
      "Cómo se colocan las tejas cerámicas sobre madera y sobre losa, y una guía general para instalar celosías cerámicas. Fabricación propia en Colonia Caroya.",
  },
  hero: {
    kicker: "Productos",
    titulo: "Manual de colocación",
    subcopy:
      "Cómo se colocan nuestras tejas y celosías. Una guía para tu obra; ante cualquier duda, te asesoramos.",
  },
  tejas: {
    kicker: "Tejas",
    titulo: "Instrucciones de colocación",
    intro: "Elegí el tipo de techo para ver cómo se arma, capa por capa.",
    // Esquemas y capas del sitio anterior de Tejas Fantini (material del cliente).
    sistemas: [
      {
        id: "madera",
        nombre: "Sobre madera",
        img: "/images/manual/techo-madera.webp",
        imgLabel: "Esquema de un techo de tejas sobre estructura de madera, con sus capas numeradas",
        capas: ["Entablonado", "Aislación hidráulica", "Listón principal", "Listón", "Cabio / tirante", "Teja canal", "Teja cobija", "Alfajía"],
      },
      {
        id: "losa",
        nombre: "Sobre losa",
        img: "/images/manual/techo-losa.webp",
        imgLabel: "Esquema de un techo de tejas sobre losa, con sus capas numeradas",
        capas: [
          "Losa",
          "Membrana asfáltica (aislante hidrófugo)",
          "Listones de poliestireno expandido (7 × 5 cm)",
          "Mortero a la cal",
          "Teja canal",
          "Teja cobija",
          "Adhesivo impermeable potenciado (Klaukol)",
        ],
      },
    ] satisfies SistemaColocacion[],
  },
  celosias: {
    kicker: "Celosías",
    titulo: "Cómo se instala una celosía",
    intro:
      "Las celosías se levantan pieza por pieza, como un muro calado. Estos son los pasos generales para un paño interior o exterior.",
    // GUÍA GENERAL PROVISORIA: buenas prácticas habituales para muros calados de
    // cerámica. Reemplazar por las instrucciones oficiales de Fantini cuando
    // las mande el cliente (Fran las está pidiendo).
    pasos: [
      {
        titulo: "Planificá el paño",
        texto:
          "Definí dónde va, su tamaño y si es interior o exterior. La celosía es un cerramiento: no soporta cargas de la estructura. En paños grandes, preveé columnas, vigas o un marco donde anclarla.",
      },
      {
        titulo: "Base firme y replanteo",
        texto:
          "Arrancá sobre una base firme, limpia y nivelada (contrapiso, viga o solera). Marcá los ejes y tendé hilos para guiar la primera hilada.",
      },
      {
        titulo: "Asentá las piezas",
        texto:
          "Humedecé las piezas antes de colocarlas y asentalas con mortero de asiento o adhesivo cementicio, con juntas parejas de alrededor de 1 cm.",
      },
      {
        titulo: "Plomo y nivel",
        texto:
          "Hilada por hilada, verificá con nivel y plomada que el paño quede derecho. Retirá el mortero que rebalsa antes de que fragüe.",
      },
      {
        titulo: "Refuerzo y anclaje",
        texto:
          "En paños altos o anchos, colocá armadura en las juntas horizontales cada algunas hiladas y anclala a la estructura lateral. El refuerzo lo define el profesional a cargo de la obra.",
      },
      {
        titulo: "Terminación",
        texto:
          "Tomá las juntas y limpiá la superficie con cepillo suave y agua. En exteriores podés aplicar un hidrorrepelente transparente que no cambie el color del cerámico.",
      },
    ],
    nota: "Guía general de referencia: cada obra es distinta. Para tu proyecto, consultanos o consultá con el profesional a cargo.",
    img: "/images/renders/quadrado-3.jpg",
    imgLabel: "Baño integrado con ventana de celosía Quadrado",
  },
  cta: {
    titulo: "¿Dudas con la colocación?",
    subcopy: "Contanos tu obra y te asesoramos con las piezas, las cantidades y la colocación.",
    cta: ctaPresupuesto,
  },
};

/* ------------------------------- FOOTER ----------------------------- */
export const footer = {
  tagline: "Tejas cerámicas y celosías. Fabricación propia en Colonia Caroya.",
  legal: `© ${new Date().getFullYear()} Tejas Fantini`,
};
