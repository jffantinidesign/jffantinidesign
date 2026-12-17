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

/** Envíos (3.ª corrección): todavía no se cotiza flete online. */
export const envios = {
  titulo: "Envíos a todo el país",
  texto: "Hacemos envíos a todo el país. El costo se cotiza según destino y cantidad de pallets.",
} as const;

/** Copy de la calculadora / lista de pedido (se arma la consulta y sale por WhatsApp). */
export const pedidoCopy = {
  kicker: "Calculá tu pedido",
  titulo: "¿Cuántos m² necesitás?",
  ayuda: "Se entrega por pallet completo. Sumá los modelos que quieras y envianos el pedido por WhatsApp.",
  agregar: "Agregar al pedido",
  actualizar: "Actualizar pedido",
  consultarSolo: "Consultar solo este por WhatsApp",
  verPedido: "Ver pedido",
  tituloLista: "Tu pedido",
  vacio: "Todavía no agregaste productos. Entrá a la ficha de una teja o celosía y calculá los m² que necesitás.",
  localidad: "Localidad / provincia de entrega (opcional)",
  enviar: "Enviar pedido por WhatsApp",
  sinPrecios: "Sin precios online: te respondemos con el presupuesto y el costo de envío.",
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

/** SEO de una página: título sin marca (la plantilla agrega " | Fantini"), descripción e imagen para compartir. */
export interface PageMeta {
  title: string;
  description: string;
  /** JPG 1200×630 en /public/og. */
  ogImage: string;
  ogAlt: string;
}

/** Fila de ficha técnica (campo → valor). */
export interface FichaItem {
  campo: string;
  valor: string;
}

/** Datos para calcular un pedido por m² (se vende por pallet completo). */
export interface DatosPedido {
  piezasM2: number;
  piezasPallet: number;
  /** m² que cubre un pallet completo. */
  m2Pallet: number;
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
  /** Cantidades por m² y por pallet (calculadora de pedido). */
  pedido: DatosPedido;
  /** Renders de aplicación — galería grande de la página del modelo. */
  renders: ImageItem[];
}

/* ------------------------------ INICIO ------------------------------ */
export const home = {
  meta: {
    title: "Fantini — Tejas y celosías cerámicas en Córdoba",
    description:
      "Fábrica familiar de tejas y celosías cerámicas en Colonia Caroya, Córdoba, desde 1955. Tejas Colonial y Caribe y cinco modelos de celosía. Pedí presupuesto.",
    ogImage: "/og/inicio.jpg",
    ogAlt: "Baño con celosía cerámica Quadrado frente a un patio verde",
  } satisfies PageMeta,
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
        descripcion: "Tejas cerámicas de fabricación propia, en dos modelos —Colonial y Caribe— y en color natural o negro.",
        imgLabel: "Casas con techo de tejas cerámicas Fantini",
        img: "/images/tejas/caribe-patio-olivo.jpg",
        imgReposo: "/images/tejas/caribe-casa-atardecer.jpg",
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
        descripcion: "La belleza de lo natural e imperfecto: la tierra cocida, sus texturas y el paso del tiempo como valor, no como defecto.",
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
    title: "Nosotros: fábrica de cerámica desde 1955",
    description:
      "Fábrica familiar en Colonia Caroya, Córdoba. Desde 1955 transformamos la tierra en tejas, ladrillos y celosías cerámicas. Conocé la historia de Fantini.",
    ogImage: "/og/nosotros.jpg",
    ogAlt: "Cerros de arcilla roja bajo un cielo con nubes",
  } satisfies PageMeta,
  hero: {
    kicker: "Nosotros · Desde 1955",
    // Texto del cliente (2.ª corrección): la frase de apertura de la historia.
    titulo: `Hace más de ${TRAYECTORIA_ANIOS} años que nuestro trabajo empieza en la tierra.`,
    /** Foto de arcilla a sangre (vertical 4:5, se recorta según la pantalla). */
    img: "/images/nosotros/arcilla.jpg",
  },
  historia: {
    titulo: "Nuestra historia",
    lead: "Somos una fábrica familiar ubicada en Colonia Caroya, Córdoba. Desde 1955 trabajamos la tierra, transformándola a través del fuego en piezas de cerámica pensadas para perdurar en el tiempo.",
    parrafos: [
      "Fundada por Juan Fernando Fantini, nuestra historia se construyó de generación en generación. En 1977 se incorporó su hijo Hugo y, diez años más tarde, Ariel, dando continuidad a un legado familiar basado en el oficio, la calidad y el compromiso con lo que hacemos. Hoy se suma la nueva generación, Valentina y Renzo Fantini, que lleva ese mismo oficio hacia adelante.",
      "Con el paso de los años, incorporamos nuevas tecnologías, ampliamos nuestra producción y sumamos una línea de ladrillos cerámicos. Pero el origen sigue siendo el mismo: la tierra, la materia y la transformación.",
    ],
    /** Foto histórica real de la familia Fantini (vertical). */
    img: "/images/nosotros-historica.webp",
    imgLabel: "Foto histórica en blanco y negro: la familia Fantini reunida al pie de la chimenea de ladrillo del horno",
    /** Epígrafe chico debajo de la historia. [PENDIENTE: confirmar año/lugar de la foto] */
    imgCaption: "Archivo familiar Fantini — Colonia Caroya",
  },
  /** Fotos de archivo de la planta (escaneos ~1100 px: no mostrarlas más anchas que ~800 px CSS c/u).
   *  La de la vagoneta con los bloques de arcilla pasó a ser el fondo de "Una nueva mirada". */
  archivo: {
    kicker: "Archivo Fantini",
    imagenes: [
      {
        src: "/images/nosotros/archivo-planta.jpg",
        width: 1086,
        height: 732,
        alt: "Foto de archivo a color: maquinaria de la planta, con la cinta transportadora y la protección naranja de la polea",
        caption: "Maquinaria de la planta, archivo familiar",
      },
    ],
  },
  nuevaMirada: {
    titulo: "Una nueva mirada sobre la materia",
    /** Bajada en tres tiempos: cada oración entra animada en su propia línea. */
    lead: ["Hoy volvemos a mirar lo que hacemos.", "A transformar.", "A crear con otra visión."],
    /** Fondo: foto de archivo — la vagoneta cargada de bloques de arcilla en la planta (bajo un velo oscuro).
     *  Escaneo de 1104 px: a sangre se ve algo blando, el velo lo disimula. Antes: "/images/renders/art-deco-4.jpg". */
    img: "/images/nosotros/archivo-vagoneta.jpg",
    // "Fantini. Materia y Diseño" va en cursiva (se marca en la página).
    parrafos: [
      "La materia sigue siendo nuestro punto de partida, pero descubrimos nuevas posibilidades en ella. Una forma, una textura, un patrón, un espacio.",
      "Así nace Fantini. Materia y Diseño, una nueva etapa que amplía nuestra mirada sobre la cerámica y su relación con la arquitectura y los espacios que habitamos.",
      "A nuestra trayectoria en la producción de tejas y ladrillos se suma ahora el desarrollo de celosías cerámicas, llevando el mismo conocimiento de la materia hacia nuevas formas de expresión y diseño.",
      "Porque creemos que la materia no solo construye, también puede transformar la manera en que habitamos y percibimos los espacios.",
    ],
    firma: "Fantini. Materia y Diseño. Desde 1955.",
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
    title: "Productos: celosías y tejas cerámicas",
    description:
      "Galería virtual de celosías cerámicas aplicadas en interiores, exteriores y fachadas, y tejas Colonial y Caribe de fabricación propia en Córdoba.",
    ogImage: "/og/productos.jpg",
    ogAlt: "Living con un muro divisor de celosía cerámica Art Deco",
  } satisfies PageMeta,
  hero: {
    kicker: "Productos",
    titulo: "Galería virtual",
    subcopy: "Un espacio de inspiración. Deslizá las fotos y tocá el modelo que te guste para ver todas sus imágenes.",
  },
  celosiasBloque: {
    nombre: "Celosías",
    descripcion: "Divisores de ambiente de cerámica: separan sin cerrar, con la calidez de la tierra cocida.",
    imgLabel: "Living con un muro divisor de celosía Art Deco de piso a techo",
    img: "/images/renders/art-deco-1.jpg",
    href: "/productos/celosias",
    cta: "Ver celosías",
  },
  tejas: {
    nombre: "Tejas",
    descripcion:
      "Tejas cerámicas de fabricación propia, en dos modelos —Colonial y Caribe— y en color natural o negro.",
    imgLabel: "Casa con techo de tejas Caribe Fantini al atardecer",
    img: "/images/tejas/caribe-casa-atardecer.jpg",
    href: "/productos/tejas",
    cta: "Ver tejas",
  },
};

/* ------------------------------- TEJAS ------------------------------ */
/** Modelo de teja (página /productos/tejas/[modelo]). */
export interface ModeloTeja {
  slug: string;
  nombre: string;
  href: string;
  descripcion: string;
  /** Dato corto para la tarjeta del modelo (medidas · rendimiento). */
  resumen: string;
  /** Meta description de su página (120–155 caracteres). */
  metaDescripcion: string;
  /** Foto de producto de la pieza, sobre fondo --color-pieza (#0C0908). */
  img: string;
  imgLabel: string;
  /** Texto de "Sobre el modelo". */
  parrafos: string[];
  /** Fotos de techos con el modelo; la primera es el hero de la página. */
  fotos: ImageItem[];
  ficha: FichaItem[];
  /** Cantidades por m² y por pallet (calculadora de pedido). */
  pedido: DatosPedido;
  /** Manual en PDF propio del modelo (si existe). */
  manualPdf?: string;
}

const modelosTeja: ModeloTeja[] = [
  {
    slug: "colonial",
    nombre: "Colonial",
    href: "/productos/tejas/colonial",
    descripcion: "La teja curva de siempre: canal y cobija que se alternan para un techo de líneas suaves.",
    resumen: "20 × 44 cm · 25 piezas por m² · natural o negra",
    metaDescripcion:
      "Teja cerámica Colonial de fabricación propia en Córdoba: 20 × 44 cm, 25 piezas por m², en color natural o negro. Ficha técnica y colocación.",
    img: "/images/tejas/colonial-pieza.webp",
    imgLabel: "Teja cerámica Colonial Fantini, vista de producto sobre fondo negro",
    parrafos: [
      "La teja colonial, también llamada muslera o lomada, es la pieza curva que se coloca alternando canal y cobija. El resultado es un techo de líneas suaves y sombras profundas, en el color natural de la tierra cocida o en negro.",
      "Se coloca sobre estructura de madera o sobre losa. En el manual de colocación está el armado de cada sistema, capa por capa.",
    ],
    fotos: [
      { src: "/images/tejas/colonial-techo-cumbrera.jpg", alt: "Cumbrera de un techo de tejas coloniales contra el cielo despejado" },
    ],
    ficha: [
      { campo: "Material", valor: "Cerámico de tierra cocida" },
      { campo: "Medidas de la pieza", valor: "20 × 44 cm" },
      { campo: "Peso por pieza", valor: "1,8 kg" },
      { campo: "Piezas por m²", valor: "25" },
      { campo: "Peso por m²", valor: "45 kg" },
      { campo: "Largo útil", valor: "36 cm" },
      // El catálogo dice "35 % (ángulo 10°)": 35 % son ~19°. Confirmar con el cliente.
      { campo: "Pendiente mínima de techo", valor: "[PENDIENTE: 35 % o 10°]" },
      { campo: "Colores", valor: "Natural de la tierra cocida o negro" },
      // Dato del cliente (3.ª corrección).
      { campo: "Unidades por pallet", valor: "730" },
      { campo: "Rendimiento por pallet", valor: "29,2 m² aprox." },
    ],
    pedido: { piezasM2: 25, piezasPallet: 730, m2Pallet: 29.2 },
  },
  {
    slug: "caribe",
    nombre: "Caribe",
    href: "/productos/tejas/caribe",
    descripcion:
      "Una pieza que une la curva de la teja colonial con un ala que se solapa con la siguiente: menos piezas por m² y un techo de líneas regulares.",
    resumen: "27 × 45 cm · 10 piezas por m² · natural o negra",
    metaDescripcion:
      "Teja cerámica Caribe de fabricación propia en Córdoba: 27 × 45 cm, 10 piezas por m², natural o negra. Ficha técnica y manual de instalación en PDF.",
    img: "/images/tejas/caribe-pieza.webp",
    imgLabel: "Teja cerámica Caribe Fantini, vista de producto sobre fondo negro",
    // Textos del manual de instalación de la Teja Caribe (PDF del cliente).
    parrafos: [
      "La Teja Caribe es un revestimiento para techos de casas, conjuntos residenciales y quinchos, entre otros. Brinda protección y una estética tradicional que realza el carácter de la construcción. Está disponible en el color natural de la tierra cocida y en negro.",
      "Se coloca de derecha a izquierda y de abajo hacia arriba, sobre costaneras cada 370 a 380 mm y con una pendiente mínima del 30 %. Se fija con alambre galvanizado, clavo o tornillo, y la cumbrera se resuelve con teja colonial.",
    ],
    // Los renders muestran el perfil de la Caribe (curva con ala).
    fotos: [
      { src: "/images/tejas/caribe-casa-atardecer.jpg", alt: "Casa con techo de tejas Caribe Fantini al atardecer" },
      { src: "/images/tejas/caribe-patio-olivo.jpg", alt: "Patio con olivo y techo de tejas Caribe Fantini sobre vigas de madera" },
      { src: "/images/tejas/caribe-ventanal-atardecer.jpg", alt: "Techo de tejas Caribe Fantini sobre un ventanal, con la luz del atardecer" },
      { src: "/images/tejas/caribe-techo.jpg", alt: "Techo terminado con tejas Caribe Fantini bajo un cielo azul" },
    ],
    ficha: [
      { campo: "Material", valor: "Cerámico de tierra cocida" },
      { campo: "Medidas nominales", valor: "27 × 45 cm" },
      { campo: "Peso por pieza", valor: "3 kg aprox." },
      { campo: "Piezas por m² colocado", valor: "10" },
      { campo: "Peso por m² colocado", valor: "30 kg" },
      { campo: "Colores", valor: "Natural de la tierra cocida o negro" },
      { campo: "Pendiente mínima", valor: "30 %" },
      { campo: "Fijación", valor: "Alambre galvanizado calibre 16, clavo de 1,5\"–2\" o tornillo" },
      { campo: "Unidades por pallet", valor: "400" },
      { campo: "Rendimiento por pallet", valor: "40 m²" },
    ],
    pedido: { piezasM2: 10, piezasPallet: 400, m2Pallet: 40 },
    manualPdf: "/descargas/manual-instalacion-teja-caribe-fantini.pdf",
  },
];

export const tejas = {
  meta: {
    title: "Tejas cerámicas Colonial y Caribe",
    description:
      "Tejas cerámicas de fabricación propia en Córdoba: modelos Colonial y Caribe, en color natural o negro. Medidas, piezas por m² y fichas técnicas.",
    ogImage: "/og/tejas.jpg",
    ogAlt: "Casa con techo de tejas Caribe Fantini al atardecer",
  } satisfies PageMeta,
  hero: {
    kicker: "Productos",
    titulo: "Tejas",
    subcopy: "Tejas cerámicas de fabricación propia, en dos modelos —Colonial y Caribe— y en color natural o negro.",
    disponibilidad: "Fabricación propia · consultá plazos y cantidades",
    cta: ctaPresupuesto,
    // Solo fotos de buena resolución (2.ª corrección del cliente).
    imagenes: [
      // Los tres renders nuevos primero (dic. 2026); después, las fotos reales.
      { src: "/images/tejas/caribe-casa-atardecer.jpg", alt: "Casa con techo de tejas Caribe Fantini al atardecer" },
      { src: "/images/tejas/caribe-patio-olivo.jpg", alt: "Patio con olivo y techo de tejas Caribe Fantini sobre vigas de madera" },
      { src: "/images/tejas/caribe-ventanal-atardecer.jpg", alt: "Techo de tejas Caribe Fantini sobre un ventanal, con la luz del atardecer" },
      { src: "/images/tejas/tejas-techo-general.jpg", alt: "Techo de tejas cerámicas Fantini con las sierras de fondo" },
      { src: "/images/tejas/caribe-techo.jpg", alt: "Techo terminado con tejas Caribe Fantini bajo un cielo azul" },
      { src: "/images/tejas/colonial-techo-cumbrera.jpg", alt: "Cumbrera de un techo de tejas coloniales contra el cielo despejado" },
    ] satisfies ImageItem[],
  },
  modelos: {
    titulo: "Modelos",
    subcopy: "Dos modelos de teja cerámica, con la misma tierra y la misma cocción. Los dos están disponibles en color natural y en negro.",
    items: modelosTeja,
  },
  descripcion: {
    titulo: "Las tejas de Fantini",
    parrafos: [
      "Nuestras tejas se fabrican con tierra de la zona, moldeada y cocida en nuestra planta de Colonia Caroya. El resultado es una pieza resistente, estable y con esa estética cálida que solo da el cerámico.",
      "Elegir teja es una decisión estética que sigue siendo tan funcional como siempre: la cobertura de la arquitectura de siempre, con el carácter de la tierra cocida.",
    ],
    img: "/images/tejas/colonial-techo-cumbrera.jpg",
    imgLabel: "Cumbrera de un techo de tejas coloniales contra el cielo despejado",
  },
  caracteristicas: {
    titulo: "Ventajas del cerámico",
    subcopy: "Propiedades de la tierra cocida como material de cubierta — no del producto Fantini en particular.",
    items: [
      {
        titulo: "Aislación térmica",
        descripcion:
          "La tierra cocida tiene alta inercia térmica: retiene el calor en invierno y demora el ingreso de calor en verano, ayudando a mantener una temperatura más estable adentro.",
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
          "El cerámico no necesita pintura: el color de la teja no se descascara con el sol ni con la lluvia, y el techo gana carácter con el tiempo.",
      },
      {
        titulo: "Bajo mantenimiento",
        descripcion:
          "No hay que pintarlo ni sellarlo. Si una pieza se rompe, se reemplaza sola, sin tocar el resto del techo.",
      },
      {
        titulo: "Material natural",
        descripcion: "Es tierra, agua y fuego: un material 100% natural y reciclable, sin componentes sintéticos.",
      },
    ] satisfies ValueItem[],
  },
  galeria: {
    titulo: "Galería",
    imagenes: [
      { src: "/images/tejas/caribe-casa-atardecer.jpg", alt: "Casa con techo de tejas Caribe Fantini al atardecer" },
      { src: "/images/tejas/caribe-patio-olivo.jpg", alt: "Patio con olivo y techo de tejas Caribe Fantini sobre vigas de madera" },
      { src: "/images/tejas/caribe-ventanal-atardecer.jpg", alt: "Techo de tejas Caribe Fantini sobre un ventanal, con la luz del atardecer" },
      { src: "/images/tejas/caribe-techo.jpg", alt: "Techo terminado con tejas Caribe Fantini bajo un cielo azul" },
      { src: "/images/tejas/colonial-techo-cumbrera.jpg", alt: "Cumbrera de un techo de tejas coloniales contra el cielo despejado" },
      { src: "/images/tejas/tejas-techo-general.jpg", alt: "Techo de tejas cerámicas Fantini con las sierras de fondo" },
    ] satisfies ImageItem[],
  },
  cta: { titulo: "¿Cuántas tejas necesitás?", subcopy: "Contanos tu proyecto y te pasamos un presupuesto.", cta: ctaPresupuesto },
};

/** Modelo de teja por slug (páginas /productos/tejas/[modelo]). */
export function getModeloTeja(slug: string): ModeloTeja | undefined {
  return modelosTeja.find((m) => m.slug === slug);
}

/* ------------------------------ CELOSÍAS ---------------------------- */
export const celosias = {
  meta: {
    title: "Celosías cerámicas: divisores y fachadas",
    description:
      "Celosías de cerámica de fabricación propia: Quadrado, Art Deco, Prisma, Trama y Lua. Divisores, fachadas y barandas que dejan pasar la luz y el aire.",
    ogImage: "/og/celosias.jpg",
    ogAlt: "Comedor con balcón de celosía cerámica Lua al atardecer",
  } satisfies PageMeta,
  hero: {
    kicker: "Celosías",
    titulo: "Celosías.",
    subcopy: "Dividen el espacio sin cerrarlo: dejan pasar la luz, el aire y el diseño.",
    cta: ctaPresupuesto,
    imgLabel: "Celosía cerámica como divisor de ambiente",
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
        imgLabel: "Pieza de celosía cerámica Quadrado",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "El cuadrado, la forma más honesta de la arquitectura. Sin ornamento, sin gesto de más: módulo, ritmo y proporción. La base de la que parte toda grilla.",
        espacio: "QUADRADO nos invita a explorar nuevas formas de dividir y conectar los espacios, entendiendo que la privacidad también puede construirse a través de la luz. Su geometría simple y repetitiva genera un límite permeable que permite conservar la intimidad sin perder la continuidad visual ni la relación entre los ambientes. Nos interesa cómo su trama deja entrever lo que sucede del otro lado, permitiendo que la luz natural atraviese el material y dibuje sombras que acompañan la espacialidad.",
        // Ficha técnica del catálogo 2026, con correcciones del cliente (dic. 2026).
        ficha: [
          { campo: "Material", valor: "Cerámico de tierra cocida" },
          { campo: "Ancho × alto", valor: "240 × 120 mm" },
          { campo: "Profundidad", valor: "90 mm" },
          { campo: "Peso promedio", valor: "1,79 kg" },
          { campo: "Piezas por m²", valor: "32" },
          { campo: "Piezas por pallet", valor: "160" },
          { campo: "Rendimiento por pallet", valor: "5 m²" },
          { campo: "Pedido mínimo", valor: "1 pallet (5 m²)" },
        ],
        pedido: { piezasM2: 32, piezasPallet: 160, m2Pallet: 5 },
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
        imgLabel: "Pieza de celosía cerámica Art Deco",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "Un sol que irradia desde el centro, encerrado en geometría pura. Es el gesto más reconocible del Art Deco, el estilo que marcó la arquitectura y el diseño de los años 1920 y 1930.",
        espacio: "Pensamos la celosía ART DECO como una forma de conectar los espacios, manteniendo cierta independencia entre ellos. En este caso, acompaña la transición entre el hall de ingreso y el living, dejando pasar la luz y permitiendo descubrir lo que sucede del otro lado. Su geometría y la calidez del material le dan personalidad al ambiente, recuperando algo de la esencia de una época y llevándola a una forma más actual de habitar.",
        // Ficha técnica del catálogo 2026, con correcciones del cliente (dic. 2026).
        ficha: [
          { campo: "Material", valor: "Cerámico de tierra cocida" },
          { campo: "Ancho × alto", valor: "120 × 120 mm" },
          { campo: "Profundidad", valor: "90 mm" },
          { campo: "Peso promedio", valor: "1,27 kg" },
          { campo: "Piezas por m²", valor: "64" },
          { campo: "Piezas por pallet", valor: "320" },
          { campo: "Rendimiento por pallet", valor: "5 m²" },
          { campo: "Pedido mínimo", valor: "1 pallet (5 m²)" },
        ],
        pedido: { piezasM2: 64, piezasPallet: 320, m2Pallet: 5 },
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
        imgLabel: "Pieza de celosía cerámica Prisma",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "Triángulos que se alternan, como las caras de un prisma. Una forma pura que, igual que el cristal, transforma la luz que la atraviesa.",
        espacio: "PRISMA nos invita a pensar la arquitectura desde la experiencia de habitar, desde las sensaciones que puede despertar un material en relación con su entorno. En medio del movimiento de la ciudad, su trama construye una nueva manera de mirar hacia afuera, dejando que la luz atraviese los espacios, dibuje sombras y transforme las atmósferas a lo largo del día. Su ritmo y su color aportan calidez al paisaje urbano, mientras su geometría resuelve la fachada integrando protección solar, baranda e identidad arquitectónica en un mismo gesto. Una envolvente que nos permite explorar cómo un mismo elemento puede transformar nuestra forma de percibir, sentir y vivir la ciudad.",
        // Ficha técnica del catálogo 2026, con correcciones del cliente (dic. 2026).
        ficha: [
          { campo: "Material", valor: "Cerámico de tierra cocida" },
          { campo: "Ancho × alto", valor: "120 × 180 mm" },
          { campo: "Profundidad", valor: "90 mm" },
          { campo: "Peso promedio", valor: "1,765 kg" },
          { campo: "Piezas por m²", valor: "46" },
          { campo: "Piezas por pallet", valor: "234" },
          { campo: "Rendimiento por pallet", valor: "5 m²" },
          { campo: "Pedido mínimo", valor: "1 pallet (5 m²)" },
        ],
        pedido: { piezasM2: 46, piezasPallet: 234, m2Pallet: 5 },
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
        imgLabel: "Pieza de celosía cerámica Trama",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "Inspirada en los patrones de la naturaleza: una trama orgánica de líneas libres que se encuentran como ramas, grietas o nervaduras, formando una pieza única.",
        espacio: "En este espacio, la celosía se convierte en parte del diseño de la barra, acompañando sus curvas y aportando una textura que le da identidad al lugar. Su geometría orgánica, inspirada en las formas de la naturaleza, genera un juego de luces y profundidades que cambia según desde dónde se la mire. Nos interesa cómo un material puede adaptarse a distintas superficies y dialogar con otros elementos, como la madera, el bronce y la iluminación, construyendo una atmósfera con personalidad propia.",
        // Ficha técnica del catálogo 2026, con correcciones del cliente (dic. 2026).
        ficha: [
          { campo: "Material", valor: "Cerámico de tierra cocida" },
          { campo: "Ancho × alto", valor: "120 × 120 mm" },
          { campo: "Profundidad", valor: "90 mm" },
          { campo: "Peso promedio", valor: "1,33 kg" },
          { campo: "Piezas por m²", valor: "64" },
          { campo: "Piezas por pallet", valor: "320" },
          { campo: "Rendimiento por pallet", valor: "5 m²" },
          { campo: "Pedido mínimo", valor: "1 pallet (5 m²)" },
        ],
        pedido: { piezasM2: 64, piezasPallet: 320, m2Pallet: 5 },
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
        imgLabel: "Pieza de celosía cerámica Lua",
        // Textos del cliente (catálogo 2026): origen de la forma y su uso en el espacio.
        origen: "Las fases de la luna, de la creciente a la llena, en una sola pieza. Un ciclo completo hecho geometría, heredero de los cobogós que el modernismo brasileño convirtió en arquitectura.",
        espacio: "LUA nos invita a pensar el dormitorio desde las sensaciones que despierta la luz natural. Su geometría, inspirada en las fases de la luna, permite que el sol atraviese el espacio dibujando formas que se proyectan sobre las paredes, el piso y los objetos cotidianos. Nos interesa cómo esa luz va transformando la atmósfera a lo largo del día, haciendo visible el paso del tiempo y generando distintas maneras de percibir un mismo lugar. LUA se convierte así en parte de la experiencia de habitar, aportando intimidad, calidez y una relación más sensible con la luz y sus movimientos.",
        // Ficha técnica del catálogo 2026, con correcciones del cliente (dic. 2026).
        ficha: [
          { campo: "Material", valor: "Cerámico de tierra cocida" },
          { campo: "Ancho × alto", valor: "240 × 120 mm" },
          { campo: "Profundidad", valor: "90 mm" },
          { campo: "Peso promedio", valor: "1,80 kg" },
          { campo: "Piezas por m²", valor: "32" },
          { campo: "Piezas por pallet", valor: "160" },
          { campo: "Rendimiento por pallet", valor: "5 m²" },
          { campo: "Pedido mínimo", valor: "1 pallet (5 m²)" },
        ],
        pedido: { piezasM2: 32, piezasPallet: 160, m2Pallet: 5 },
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

/** Modelo pedible (armado del pedido en Contacto): tejas y celosías en una sola lista. */
export interface ModeloPedible {
  tipo: "teja" | "celosia";
  slug: string;
  nombre: string;
  href: string;
  /** Foto de la pieza sobre negro (miniatura). */
  img: string;
  datos: DatosPedido;
}

export const modelosPedibles: { tejas: ModeloPedible[]; celosias: ModeloPedible[] } = {
  tejas: modelosTeja.map((m) => ({ tipo: "teja", slug: m.slug, nombre: m.nombre, href: m.href, img: m.img, datos: m.pedido })),
  celosias: celosias.modelos.items.map((m) => ({
    tipo: "celosia",
    slug: m.slug,
    nombre: m.nombre,
    href: m.href,
    img: m.img,
    datos: m.pedido,
  })),
};

/* ------------------------------ CONTACTO ---------------------------- */
export const contacto = {
  meta: {
    title: "Contacto y presupuesto",
    description:
      "Pedí presupuesto o asesoramiento sobre tejas y celosías cerámicas. Escribinos por WhatsApp o visitá la fábrica en Calle 39 N° 1500, Colonia Caroya.",
    ogImage: "/og/contacto.jpg",
    ogAlt: "Living con un muro divisor de celosía cerámica Art Deco",
  } satisfies PageMeta,
  hero: {
    kicker: "Contacto",
    titulo: "Pedí tu presupuesto o asesoramiento",
    subcopy: "Completá el formulario o escribinos por WhatsApp. Te respondemos a la brevedad.",
    /** Fondo del hero: render de living con muro de celosía Art Deco. */
    img: "/images/renders/art-deco-1.jpg",
  },
  form: {
    // Estados en la voz del sitio, sin disculpas genéricas.
    enviando: "Enviando…",
    exito: "¡Listo! Recibimos tu consulta y te respondemos a la brevedad.",
    // Presupuesto: el pedido sale armado por WhatsApp.
    exitoWhatsApp: "¡Listo! Te abrimos WhatsApp con tu pedido armado.",
    exitoWhatsAppAyuda: "Solo tenés que tocar Enviar en el chat. Si no se abrió, usá el botón de abajo.",
    error: "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.",
  },
  datos: {
    titulo: "Datos directos",
    pendiente: "[PENDIENTE: confirmar horarios de atención]",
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
    title: "Manual de colocación de tejas y celosías",
    description:
      "Cómo instalar tejas Colonial y Caribe y colocar celosías cerámicas: pendientes, fijaciones, refuerzos y juntas. Descargá los manuales técnicos en PDF.",
    ogImage: "/og/manual.jpg",
    ogAlt: "Baño con ventana de celosía cerámica Quadrado",
  } satisfies PageMeta,
  hero: {
    kicker: "Productos",
    titulo: "Manual de colocación",
    subcopy:
      "Lo esencial para instalar nuestras tejas y celosías cerámicas, y los manuales técnicos completos para descargar. Ante cualquier duda, te asesoramos.",
  },
  /** Manuales completos en PDF (public/descargas). Actualizar peso/páginas si cambia el archivo. */
  descargas: [
    {
      id: "tejas",
      titulo: "Manual de instalación · Teja Caribe",
      descripcion: "Costaneras, pendiente, orden de colocación, cumbrera, remates laterales y ficha técnica.",
      href: "/descargas/manual-instalacion-teja-caribe-fantini.pdf",
      meta: "PDF · 10 páginas · 4,9 MB",
    },
    {
      id: "celosias",
      titulo: "Manual técnico de colocación · Celosías",
      descripcion: "Para arquitectos y constructores: sistemas, límites de proyecto, armadura, detalles y cómputo de materiales.",
      href: "/descargas/manual-colocacion-celosias-fantini.pdf",
      meta: "PDF · 15 páginas · 1,5 MB",
    },
  ],
  tejas: {
    kicker: "Tejas",
    titulo: "Cómo se instalan las tejas",
    intro: "Elegí el tipo de techo para ver cómo se arma, capa por capa.",
    /** Resumen del manual oficial de la Teja Caribe (PDF del cliente, nov. 2026). */
    caribe: {
      titulo: "Teja Caribe: lo esencial",
      puntos: [
        { campo: "Pendiente mínima", valor: "30 %" },
        { campo: "Fijación", valor: "Alambre galvanizado calibre 16, clavo de 1,5\"–2\" o tornillo" },
        { campo: "Costaneras", valor: "Cada 370–380 mm; la primera, 20 mm más alta que las siguientes" },
        { campo: "Alero", valor: "Mínimo 50 mm" },
        { campo: "Orden de colocación", valor: "De derecha a izquierda y de abajo hacia arriba" },
        { campo: "Cumbrera", valor: "Teja colonial con traslape de 5 a 10 cm, sobre mortero o fijada al rastrel" },
        { campo: "Rendimiento", valor: "10 tejas por m² · 30 kg/m² (pieza de 27 × 45 cm, 3 kg)" },
      ] satisfies FichaItem[],
    },
    // Esquemas y capas del sitio anterior de Fantini (material del cliente).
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
    titulo: "Cómo se colocan las celosías",
    intro:
      "La celosía es un cerramiento calado, no una estructura: cada paño va dentro de un marco y se levanta hilada por hilada con Fantini Pegamento. Estas son las claves del manual técnico.",
    // Resumen del manual técnico oficial de celosías (PDF del cliente, v1.0
    // nov. 2026). Reemplaza la guía general provisoria que había antes.
    pasos: [
      {
        titulo: "Siempre dentro de un marco",
        texto:
          "Columnas, vigas, losas o perfiles toman el viento, el sismo y el empuje. La celosía nunca recibe cargas de losas, vigas ni dinteles.",
      },
      {
        titulo: "Primera hilada a nivel",
        texto:
          "Sobre un zócalo con barrera hidrófuga, la primera hilada se asienta en mortero nivelado. Antes, presentá una hilada en seco para ajustar el módulo.",
      },
      {
        titulo: "Pegamento, piezas secas",
        texto:
          "Las piezas no se mojan. Dos cordones de 10 mm sobre la cara de asiento y uno vertical de 6 a 8 mm, con juntas de 2 a 3 mm.",
      },
      {
        titulo: "Refuerzo con escalerilla",
        texto:
          "Cada 2 a 4 hiladas según el uso, una cama de mortero con escalerilla de alambre anclada al marco. Es lo que le da resistencia al paño.",
      },
      {
        titulo: "Juntas de movimiento",
        texto:
          "Dejá 10 a 15 mm a los lados y 15 a 20 mm arriba, con relleno compresible y sellador. Nunca calces el paño contra la viga con mortero rígido.",
      },
      {
        titulo: "Jornada y curado",
        texto:
          "Máximo 1,20 m de altura por jornada, protegido de la lluvia. El pegamento cura por completo a las 72 h: hasta entonces, no cargues ni golpees el paño.",
      },
    ],
    nota: "Barandas, parapetos y fachadas en altura requieren el cálculo de un profesional habilitado. En el manual técnico encontrás los límites de proyecto, la armadura, los detalles constructivos y el cómputo de materiales.",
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
  legal: `© ${new Date().getFullYear()} Fantini`,
};
