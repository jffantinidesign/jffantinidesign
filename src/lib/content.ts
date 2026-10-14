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
  /** Desarrollo del producto (párrafos de la página del modelo). */
  desarrollo: string[];
  ficha: FichaItem[];
  /** Renders de aplicación — galería grande de la página del modelo. */
  renders: ImageItem[];
}

/** Campos de ficha técnica comunes a todos los modelos. Valores a confirmar
 *  con el cliente — no inventar specs. */
const fichaCelosiaPendiente = (): FichaItem[] => [
  { campo: "Material", valor: "Cerámico de barro cocido" },
  { campo: "Medidas de la pieza", valor: "[PENDIENTE]" },
  { campo: "Espesor", valor: "[PENDIENTE]" },
  { campo: "Peso por pieza", valor: "[PENDIENTE]" },
  { campo: "Piezas por m²", valor: "[PENDIENTE]" },
  { campo: "Terminación", valor: "[PENDIENTE]" },
  { campo: "Uso", valor: "Interior y exterior [PENDIENTE: confirmar]" },
  { campo: "Colocación", valor: "[PENDIENTE]" },
];

/* ------------------------------ INICIO ------------------------------ */
export const home = {
  meta: {
    title: `${"Tejas Fantini"} — Tejas cerámicas y celosías | Colonia Caroya`,
    description:
      "Fábrica de tejas coloniales cerámicas con más de 60 años de oficio en Colonia Caroya, Córdoba. Fabricación propia. Conocé nuestras tejas y la nueva línea de celosías.",
  },
  hero: {
    titulo: "Tejas y Celosías",
    cta: { label: "Ver la galería", href: "/productos" },
    // Slideshow a pantalla completa (3 imágenes con fundido).
    // Renders de celosía (Quadrado primero, elegido por el cliente).
    imagenes: [
      { src: "/images/renders/quadrado-1.jpg", alt: "Baño con celosía Quadrado frente a un patio verde" },
      { src: "/images/renders/cobogo-1.jpg", alt: "Living con un muro divisor de celosía Cobogó de piso a techo", posMobile: "10% 50%" },
      { src: "/images/renders/triangulo-1.jpg", alt: "Edificio con balcones de celosía Triángulo al atardecer" },
    ] satisfies ImageItem[],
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
        imgLabel: "Celosías cerámicas Fantini aplicadas en interiores y balcones",
        img: "/images/renders/triangulo-2.jpg",
        imgReposo: "/images/renders/quadrado-2.jpg",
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
  // Conceptos de la marca (antes en Nosotros). Reemplazan a las reseñas; la
  // calificación de Google queda como línea chica en el CTA final.
  conceptos: {
    titulo: "Conceptos que valoramos",
    /** Render de fondo (muy tenue) de la banda de conceptos. */
    img: "/images/renders/quadrado-1.jpg",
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
      "Más de 60 años fabricando tejas coloniales cerámicas en Colonia Caroya, Córdoba. La historia de un oficio de familia.",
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
    parrafos: [
      "Somos una fábrica de familia en Colonia Caroya. Hace más de sesenta años —desde 1955— que trabajamos el barro en el mismo oficio: cocer piezas de cerámica que aguanten el tiempo y le den carácter a cada techo.",
      "Con los años sumamos oficio, máquinas y una línea hermana de ladrillos cerámicos. Hoy damos un paso más con las celosías, llevando el mismo material noble a los espacios interiores.",
    ],
    /** Foto histórica real de la familia Fantini (vertical). */
    img: "/images/nosotros-historica.webp",
    imgLabel: "Foto histórica en blanco y negro: la familia Fantini reunida al pie de la chimenea de ladrillo del horno",
    /** Epígrafe chico debajo de la historia. [PENDIENTE: confirmar año/lugar de la foto] */
    imgCaption: "Archivo familiar Fantini — Colonia Caroya",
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
  mirada: {
    kicker: "Nuestra mirada",
    titulo: "La estética es la función",
    intro:
      "Hace veinte años elegir teja era lo más normal; hoy es una decisión estética que sigue siendo tan funcional como siempre. Con la celosía pasa algo parecido: resuelve un problema de espacio de una manera que, además, es linda. Trabajamos con esa idea en la cabeza — la forma y la materia también cumplen una función.",
    /** Render de celosía Lua (dormitorio). */
    img: "/images/renders/lua-2.jpg",
    imgLabel: "Dormitorio con la luz atravesando un paño de celosía Lua",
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
      "Un espacio de inspiración con cada modelo de celosía cerámica aplicado en interiores, exteriores y fachadas, y nuestras tejas coloniales de fabricación propia.",
  },
  hero: {
    kicker: "Productos",
    titulo: "Galería virtual",
    subcopy:
      "Bienvenido a un espacio de inspiración. Acá te mostramos cada una de nuestras celosías aplicadas en ambientes reales — interiores, patios, fachadas — para que veas cómo trabajan la luz, la textura y el ritmo, y te imagines la tuya en tu proyecto. Recorré los modelos, mirá sus fichas técnicas y, al final, nuestra línea de tejas de siempre.",
  },
  destacadas: {
    titulo: "Destacadas",
    // Las 5 destacadas elegidas por Jere (renders), en slideshow a pantalla completa.
    imagenes: [
      {
        src: "/images/galeria/destacada-1.jpg",
        alt: "Render: comedor con balcón de celosía cerámica al atardecer", posMobile: "6% 50%",
      },
      {
        src: "/images/galeria/destacada-2.jpg",
        alt: "Render: dormitorio con la luz atravesando un paño de celosía cerámica", posMobile: "92% 50%",
      },
      {
        src: "/images/galeria/destacada-3.jpg",
        alt: "Render: recepción con un gran divisor de celosía cerámica", posMobile: "72% 50%",
      },
      {
        src: "/images/galeria/destacada-4.jpg",
        alt: "Render: edificio con balcones revestidos en celosía cerámica",
      },
      {
        src: "/images/galeria/destacada-5.jpg",
        alt: "Render: living con un muro de celosía cerámica de piso a techo", posMobile: "10% 50%",
      },
    ] satisfies ImageItem[],
  },
  modelos: {
    kicker: "Celosías",
    titulo: "Modelos de celosía",
    subcopy: "Cinco diseños, cada uno con su galería de aplicaciones y su ficha técnica.",
    linkGeneral: { label: "Todo sobre las celosías", href: "/productos/celosias" },
  },
  celosiasBloque: {
    kicker: "El lanzamiento",
    nombre: "Celosías",
    descripcion:
      "Divisores de ambiente de cerámica: una alternativa moderna y estética al Durlock, sin obra pesada.",
    imgLabel: "Living con un muro divisor de celosía Cobogó de piso a techo",
    img: "/images/renders/cobogo-1.jpg",
    href: "/productos/celosias",
    cta: "Ver celosías",
  },
  tejas: {
    kicker: "La línea tradicional",
    nombre: "Tejas",
    descripcion:
      "Tejas coloniales cerámicas para techos tradicionales. La línea de siempre, con la calidad de siempre.",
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
    cta: ctaPresupuesto,
    imgLabel: "Foto: primer plano de teja colonial Fantini",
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
    titulo: "La teja colonial de Fantini",
    parrafos: [
      "Nuestras tejas coloniales se fabrican con barro de la zona, moldeado y cocido en nuestra planta de Colonia Caroya. El resultado es una pieza resistente, estable y con esa estética cálida que solo da el cerámico.",
      "Hoy elegir teja es una decisión estética que sigue siendo tan funcional como siempre: la cobertura de la arquitectura de siempre, con el carácter del barro cocido.",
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
    img: "/images/teja-techo.png",
    imgLabel: "Detalle de la textura de las tejas coloniales cerámicas recién cocidas",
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
    titulo: "Ficha técnica",
    pendiente: "[PENDIENTE: medidas, peso y rendimiento reales de la teja colonial]",
    items: [
      { campo: "Material", valor: "Cerámico de barro cocido" },
      { campo: "Modelo", valor: "Colonial" },
      { campo: "Medidas de la pieza", valor: "[PENDIENTE]" },
      { campo: "Peso por pieza", valor: "[PENDIENTE]" },
      { campo: "Piezas por m²", valor: "[PENDIENTE]" },
      { campo: "Pendiente mínima de techo", valor: "[PENDIENTE]" },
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
      "Celosías de cerámica de fabricación propia: una alternativa moderna al Durlock para dividir ambientes con estética y sin obra pesada. Conocé la nueva línea.",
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
      { src: "/images/renders/cobogo-1.jpg", alt: "Living con un muro divisor de celosía Cobogó de piso a techo", posMobile: "10% 50%" },
      { src: "/images/renders/triangulo-1.jpg", alt: "Edificio con balcones de celosía Triángulo al atardecer" },
      { src: "/images/renders/2s-1.jpg", alt: "Barra de bar revestida en celosía 2S" },
      { src: "/images/renders/lua-2.jpg", alt: "Dormitorio con la luz atravesando un paño de celosía Lua", posMobile: "8% 50%" },
    ],
  },
  queEs: {
    titulo: "Qué es una celosía",
    parrafos: [
      "Una celosía es un muro calado: piezas cerámicas que se combinan para dividir sin cerrar del todo. Deja pasar la luz y el aire, y funciona como elemento decorativo y estructural a la vez.",
      "En vez de levantar una pared o poner Durlock, sumás una superficie de cerámico que respira, con textura, ritmo y estética propia. Resuelve un problema de espacio de una manera que, además, es linda — y ahí está la idea: la estética también es función.",
    ],
    img: "/images/renders/quadrado-2.jpg",
    imgLabel: "Recepción con un divisor de celosía Quadrado",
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
    subcopy: "Cinco diseños de celosía cerámica, pensados para combinarse entre sí o usarse como pieza única. Cada patrón es otra forma de la luz.",
    pendiente: "[PENDIENTE: ficha técnica real de cada modelo]",
    // Nombres reales del manual de marca. Ilustraciones oficiales de la marca
    // (Recursos/Ilustraciones → public/brand/celosias) como estado de reposo;
    // al pasar el cursor se revela la foto real del producto (Recursos/Ilustraciones/PNG
    // → public/images). Descripciones basadas en la geometría del patrón; la
    // ficha técnica sigue pendiente.
    // Cada modelo tiene página propia (/productos/celosias/[slug]) con
    // desarrollo, ficha técnica y galería de renders. Los renders arrancan con
    // renders de aplicación del modelo (el primero es el hero de la página).
    // Renders: D:\Clientes\Fantini (01 Lua, 02 Quadrado, 03 Triángulo, 04 Cobogó, 05 2S).
    items: [
      {
        slug: "quadrado",
        href: "/productos/celosias/quadrado",
        nombre: "Quadrado",
        descripcion: "Módulos cuadrados en retícula: el calado más puro y geométrico, puro juego de lleno y vacío.",
        imgReposo: "/brand/celosias/celosia-quadrado-hueso.svg",
        img: "/images/celosias/fantini-celosia-quadrado.webp",
        imgLabel: "Foto de la celosía modelo Quadrado",
        desarrollo: [
          "Quadrado es la celosía en su forma más esencial: módulos cuadrados que se repiten en retícula y arman un paño de lleno y vacío perfectamente ordenado. Es el modelo más sobrio de la línea, el que mejor dialoga con arquitecturas racionales y de líneas rectas.",
          "Funciona tanto como divisor de ambientes como en cerramientos y fachadas: tamiza la luz en una trama pareja y deja circular el aire, sin perder la calidez del barro cocido.",
        ],
        ficha: fichaCelosiaPendiente(),
        renders: [
          { src: "/images/renders/quadrado-1.jpg", alt: "Baño con celosía Quadrado frente a un patio verde" },
          { src: "/images/renders/quadrado-2.jpg", alt: "Recepción con un divisor de celosía Quadrado" },
          { src: "/images/renders/quadrado-3.jpg", alt: "Baño integrado con ventana de celosía Quadrado" },
          { src: "/images/renders/quadrado-4.jpg", alt: "Vanitory con las sombras de la celosía Quadrado" },
          { src: "/images/renders/quadrado-5.jpg", alt: "Dormitorio con un cabecero calado de celosía Quadrado" },
          { src: "/images/renders/quadrado-6.jpg", alt: "Detalle de celosía Quadrado con plantas" },
        ],
      },
      {
        slug: "cobogo",
        href: "/productos/celosias/cobogo",
        nombre: "Cobogó",
        descripcion: "Pétalos que se entrelazan en cada módulo. Un clásico del modernismo, orgánico y envolvente.",
        imgReposo: "/brand/celosias/celosia-cobogo-hueso.svg",
        img: "/images/celosias/fantini-celosia-cobogo.webp",
        imgLabel: "Foto de la celosía modelo Cobogó",
        desarrollo: [
          "El Cobogó nace del modernismo: pétalos que se entrelazan en cada módulo y, al repetirse, forman una trama continua, orgánica y envolvente. Es la celosía que más se reconoce como pieza de diseño.",
          "Ideal para muros de patio, galerías y divisores donde se busca un protagonista: proyecta sombras con forma de flor que cambian a lo largo del día.",
        ],
        ficha: fichaCelosiaPendiente(),
        renders: [
          { src: "/images/renders/cobogo-1.jpg", alt: "Living con un muro divisor de celosía Cobogó de piso a techo" },
          { src: "/images/renders/cobogo-2.jpg", alt: "Recepción de oficinas con celosía Cobogó detrás del mostrador" },
          { src: "/images/renders/cobogo-3.jpg", alt: "Ingreso con puerta de madera flanqueada por celosía Cobogó" },
          { src: "/images/renders/cobogo-4.jpg", alt: "Paño de celosía Cobogó bañado por la luz cenital" },
          { src: "/images/renders/cobogo-5.jpg", alt: "Hall de ingreso con celosía Cobogó en primer plano" },
        ],
      },
      {
        slug: "triangulo",
        href: "/productos/celosias/triangulo",
        nombre: "Triángulo",
        descripcion: "Módulos triangulares que arman una trama dinámica y direccional.",
        imgReposo: "/brand/celosias/celosia-triangulo-hueso.svg",
        img: "/images/celosias/fantini-celosia-triangulo.webp",
        imgLabel: "Foto de la celosía modelo Triángulo",
        desarrollo: [
          "Triángulo trabaja con módulos triangulares que, según cómo se combinen, arman tramas en zigzag, rombos o diagonales. Es el modelo más dinámico de la línea: le da dirección y movimiento a un paño.",
          "Suma tensión visual en fachadas y cerramientos, y en interiores funciona como un divisor con carácter gráfico.",
        ],
        ficha: fichaCelosiaPendiente(),
        renders: [
          { src: "/images/renders/triangulo-1.jpg", alt: "Edificio con balcones de celosía Triángulo al atardecer" },
          { src: "/images/renders/triangulo-2.jpg", alt: "Balcón de celosía Triángulo con una persona asomada" },
          { src: "/images/renders/triangulo-3.jpg", alt: "Detalle de balcones con celosía Triángulo" },
          { src: "/images/renders/triangulo-4.jpg", alt: "Balcones de celosía Triángulo iluminados al anochecer" },
          { src: "/images/renders/triangulo-5.jpg", alt: "Fachada con paños de celosía Triángulo" },
          { src: "/images/renders/triangulo-6.jpg", alt: "Edificio de celosía Triángulo visto desde la vereda" },
        ],
      },
      {
        slug: "2s",
        href: "/productos/celosias/2s",
        nombre: "2S",
        descripcion: "Curvas en “S” enfrentadas que generan un ritmo ondulado y continuo.",
        imgReposo: "/brand/celosias/celosia-2s-hueso.svg",
        img: "/images/celosias/fantini-celosia-2s.webp",
        imgLabel: "Foto de la celosía modelo 2S",
        desarrollo: [
          "2S enfrenta dos curvas en “S” dentro de cada módulo. Al repetirse, el paño se vuelve una onda continua, suave y rítmica, que suaviza la rigidez de un muro.",
          "Es una buena elección para ambientes donde se busca movimiento sin estridencia: livings, recepciones y galerías.",
        ],
        ficha: fichaCelosiaPendiente(),
        renders: [
          { src: "/images/renders/2s-1.jpg", alt: "Barra de bar revestida en celosía 2S" },
          { src: "/images/renders/2s-2.jpg", alt: "Fachada de local comercial con celosía 2S" },
          { src: "/images/renders/2s-3.jpg", alt: "Barra de bar curva con frente de celosía 2S" },
          { src: "/images/renders/2s-4.jpg", alt: "Bar con barra de celosía 2S y vista al ingreso" },
          { src: "/images/renders/2s-5.jpg", alt: "Detalle de la barra de celosía 2S" },
          { src: "/images/renders/2s-6.jpg", alt: "Fachada de celosía 2S con terraza" },
        ],
      },
      {
        slug: "lua",
        href: "/productos/celosias/lua",
        nombre: "Lua",
        descripcion: "Medias lunas que juegan con la luz y la sombra. El modelo más cálido y orgánico.",
        imgReposo: "/brand/celosias/celosia-lua-hueso.svg",
        img: "/images/celosias/fantini-celosia-lua.webp",
        imgLabel: "Foto de la celosía modelo Lua",
        desarrollo: [
          "Lua juega con medias lunas que se encuentran y se separan en cada módulo. Es el modelo más cálido y orgánico de la línea: la luz entra en formas redondeadas y la sombra se vuelve parte del diseño.",
          "Pensada para espacios que buscan calma y textura — dormitorios, patios, galerías — donde la celosía se vive de cerca.",
        ],
        ficha: fichaCelosiaPendiente(),
        renders: [
          { src: "/images/renders/lua-1.jpg", alt: "Comedor con balcón de celosía Lua al atardecer" },
          { src: "/images/renders/lua-2.jpg", alt: "Dormitorio con la luz atravesando un paño de celosía Lua" },
          { src: "/images/renders/lua-3.jpg", alt: "Balcón de celosía Lua visto desde afuera, con el comedor iluminado" },
          { src: "/images/renders/lua-4.jpg", alt: "Comedor con la sombra de la celosía Lua sobre el muro de ladrillo" },
          { src: "/images/renders/lua-5.jpg", alt: "Dormitorio con la trama de sombras de la celosía Lua" },
          { src: "/images/renders/lua-6.jpg", alt: "Fachada con balcones de celosía Lua en dos niveles" },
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
          { src: "/images/renders/cobogo-1.jpg", alt: "Living con un muro divisor de celosía Cobogó de piso a techo" },
          { src: "/images/renders/quadrado-2.jpg", alt: "Recepción con un divisor de celosía Quadrado" },
          { src: "/images/renders/lua-2.jpg", alt: "Dormitorio con la luz atravesando un paño de celosía Lua" },
          { src: "/images/renders/quadrado-3.jpg", alt: "Baño integrado con ventana de celosía Quadrado" },
          { src: "/images/renders/cobogo-2.jpg", alt: "Recepción de oficinas con celosía Cobogó detrás del mostrador" },
          { src: "/images/renders/lua-1.jpg", alt: "Comedor con balcón de celosía Lua al atardecer" },
          { src: "/images/renders/2s-1.jpg", alt: "Barra de bar revestida en celosía 2S" },
          { src: "/images/renders/lua-4.jpg", alt: "Comedor con la sombra de la celosía Lua sobre el muro de ladrillo" },
          { src: "/images/renders/quadrado-4.jpg", alt: "Vanitory con las sombras de la celosía Quadrado" },
          { src: "/images/renders/cobogo-4.jpg", alt: "Paño de celosía Cobogó bañado por la luz cenital" },
          { src: "/images/renders/lua-5.jpg", alt: "Dormitorio con la trama de sombras de la celosía Lua" },
          { src: "/images/renders/2s-3.jpg", alt: "Barra de bar curva con frente de celosía 2S" },
          { src: "/images/renders/quadrado-5.jpg", alt: "Dormitorio con un cabecero calado de celosía Quadrado" },
          { src: "/images/renders/cobogo-5.jpg", alt: "Hall de ingreso con celosía Cobogó en primer plano" },
          { src: "/images/renders/2s-4.jpg", alt: "Bar con barra de celosía 2S y vista al ingreso" },
        ],
      },
      {
        nombre: "Exteriores",
        descripcion: "Galerías, patios y quinchos con sombra y ventilación.",
        imagenes: [
          { src: "/images/renders/lua-3.jpg", alt: "Balcón de celosía Lua visto desde afuera, con el comedor iluminado" },
          { src: "/images/renders/triangulo-2.jpg", alt: "Balcón de celosía Triángulo con una persona asomada" },
          { src: "/images/renders/quadrado-1.jpg", alt: "Baño con celosía Quadrado frente a un patio verde" },
          { src: "/images/renders/2s-6.jpg", alt: "Fachada de celosía 2S con terraza" },
          { src: "/images/renders/lua-6.jpg", alt: "Fachada con balcones de celosía Lua en dos niveles" },
          { src: "/images/renders/quadrado-6.jpg", alt: "Detalle de celosía Quadrado con plantas" },
          { src: "/images/renders/cobogo-3.jpg", alt: "Ingreso con puerta de madera flanqueada por celosía Cobogó" },
          { src: "/images/renders/triangulo-3.jpg", alt: "Detalle de balcones con celosía Triángulo" },
          { src: "/images/renders/2s-8.jpg", alt: "Frente de celosía 2S con la terraza del bar" },
          { src: "/images/renders/lua-7.jpg", alt: "Balcón de celosía Lua en la fachada del edificio" },
          { src: "/images/renders/triangulo-4.jpg", alt: "Balcones de celosía Triángulo iluminados al anochecer" },
          { src: "/images/renders/quadrado-3.jpg", alt: "Baño integrado con ventana de celosía Quadrado" },
          { src: "/images/renders/2s-2.jpg", alt: "Fachada de local comercial con celosía 2S" },
          { src: "/images/renders/triangulo-8.jpg", alt: "Balcones en serie revestidos en celosía Triángulo" },
          { src: "/images/renders/lua-1.jpg", alt: "Comedor con balcón de celosía Lua al atardecer" },
        ],
      },
      {
        nombre: "Fachadas",
        descripcion: "Un frente con textura, privacidad y carácter.",
        imagenes: [
          { src: "/images/renders/triangulo-1.jpg", alt: "Edificio con balcones de celosía Triángulo al atardecer" },
          { src: "/images/renders/2s-2.jpg", alt: "Fachada de local comercial con celosía 2S" },
          { src: "/images/renders/triangulo-5.jpg", alt: "Fachada con paños de celosía Triángulo" },
          { src: "/images/renders/2s-7.jpg", alt: "Local comercial con frente de celosía 2S y terraza a la calle" },
          { src: "/images/renders/triangulo-4.jpg", alt: "Balcones de celosía Triángulo iluminados al anochecer" },
          { src: "/images/renders/lua-6.jpg", alt: "Fachada con balcones de celosía Lua en dos niveles" },
          { src: "/images/renders/triangulo-6.jpg", alt: "Edificio de celosía Triángulo visto desde la vereda" },
          { src: "/images/renders/2s-6.jpg", alt: "Fachada de celosía 2S con terraza" },
          { src: "/images/renders/triangulo-7.jpg", alt: "Frente completo de un edificio con celosía Triángulo" },
          { src: "/images/renders/lua-7.jpg", alt: "Balcón de celosía Lua en la fachada del edificio" },
          { src: "/images/renders/triangulo-3.jpg", alt: "Detalle de balcones con celosía Triángulo" },
          { src: "/images/renders/2s-8.jpg", alt: "Frente de celosía 2S con la terraza del bar" },
          { src: "/images/renders/triangulo-8.jpg", alt: "Balcones en serie revestidos en celosía Triángulo" },
          { src: "/images/renders/lua-3.jpg", alt: "Balcón de celosía Lua visto desde afuera, con el comedor iluminado" },
          { src: "/images/renders/triangulo-2.jpg", alt: "Balcón de celosía Triángulo con una persona asomada" },
        ],
      },
    ],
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
    img: "/images/renders/triangulo-3.jpg",
    imgLabel: "Detalle de balcones con celosía Triángulo",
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
    pendiente: "[PENDIENTE: confirmar teléfono, WhatsApp, horarios y email reales]",
  },
  mapa: {
    titulo: "Cómo llegar",
    imgLabel: "Mapa: ubicación de la fábrica en Colonia Caroya",
  },
};

/* ------------------------------- FOOTER ----------------------------- */
export const footer = {
  tagline: "Tejas coloniales cerámicas y celosías. Fabricación propia en Colonia Caroya.",
  legal: `© ${new Date().getFullYear()} Tejas Fantini`,
};
