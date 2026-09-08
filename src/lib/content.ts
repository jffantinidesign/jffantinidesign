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
        img: "/images/celosia-exterior.png",
        imgReposo: "/images/celosia-divisor.png",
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
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de la fábrica/taller. */
    img: "/images/nosotros-taller.png",
    imgLabel: "Ceramista trabajando una pieza de barro en un taller",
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
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real. */
    img: "/images/interior-hygge.png",
    imgLabel: "Interior cálido de materiales naturales, con luz suave",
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
      img: "/images/teja-techo.png",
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
      img: "/images/celosia-divisor.png",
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
    cta: ctaPresupuesto,
    imgLabel: "Foto: primer plano de teja colonial Fantini",
    // Fotos reales de techos de teja colonial — mismo criterio de galería que
    // Celosías (contexto + detalle + textura + materia prima), con las 5
    // fotos reales disponibles del banco de imágenes.
    imagenes: [
      { src: "/images/teja-colonial-1.jpg", alt: "Techo de tejas coloniales cerámicas contra un cielo despejado" },
      { src: "/images/teja-colonial-2.jpg", alt: "Techo de tejas coloniales con chimenea de ladrillo" },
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
    // Imágenes de referencia (banco de imágenes) — reemplazar por fotos reales de producto.
    imagenes: [
      { src: "/images/celosia-luz.png", alt: "Celosía cerámica en un muro, con la luz atravesando los vacíos" },
      { src: "/images/celosia-divisor.png", alt: "Celosía cerámica usada como divisor de ambiente en un living" },
      { src: "/images/celosia-exterior.png", alt: "Celosía cerámica en un patio exterior junto a un olivo" },
      { src: "/images/celosia-fachada.png", alt: "Gran paño de celosía cerámica en una fachada" },
      { src: "/images/celosia-textura-lua.png", alt: "Detalle de la textura de una celosía modelo Lua" },
      { src: "/images/celosia-textura-petalo.png", alt: "Detalle de una celosía de módulos con forma de pétalo" },
    ],
  },
  queEs: {
    titulo: "Qué es una celosía",
    parrafos: [
      "Una celosía es un muro calado: piezas cerámicas que se combinan para dividir sin cerrar del todo. Deja pasar la luz y el aire, y funciona como elemento decorativo y estructural a la vez.",
      "En vez de levantar una pared o poner Durlock, sumás una superficie de cerámico que respira, con textura, ritmo y estética propia. Resuelve un problema de espacio de una manera que, además, es linda — y ahí está la idea: la estética también es función.",
    ],
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de instalación. */
    img: "/images/celosia-divisor.png",
    imgLabel: "Celosía cerámica usada como divisor de ambiente en un living",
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
    pendiente: "[PENDIENTE: fotos de producto y ficha técnica real de cada modelo]",
    // Nombres reales del manual de marca. Ilustraciones oficiales de la marca
    // (Recursos/Ilustraciones → public/brand/celosias) como estado de reposo;
    // al pasar el cursor se revela la foto real del producto (Recursos/Ilustraciones/PNG
    // → public/images). Descripciones basadas en la geometría del patrón; la
    // ficha técnica sigue pendiente.
    items: [
      {
        nombre: "Quadrado",
        descripcion: "Módulos cuadrados en retícula: el calado más puro y geométrico, puro juego de lleno y vacío.",
        imgReposo: "/brand/celosias/celosia-quadrado-hueso.svg",
        img: "/images/celosia-foto-quadrado.jpg",
        imgLabel: "Foto de la celosía modelo Quadrado",
      },
      {
        nombre: "Cobogó",
        descripcion: "Pétalos que se entrelazan en cada módulo. Un clásico del modernismo, orgánico y envolvente.",
        imgReposo: "/brand/celosias/celosia-cobogo-hueso.svg",
        img: "/images/celosia-foto-cobogo.jpg",
        imgLabel: "Foto de la celosía modelo Cobogó",
      },
      {
        nombre: "Triángulo",
        descripcion: "Módulos triangulares que arman una trama dinámica y direccional.",
        imgReposo: "/brand/celosias/celosia-triangulo-hueso.svg",
        img: "/images/celosia-foto-triangulo.jpg",
        imgLabel: "Foto de la celosía modelo Triángulo",
      },
      {
        nombre: "2S",
        descripcion: "Curvas en “S” enfrentadas que generan un ritmo ondulado y continuo.",
        imgReposo: "/brand/celosias/celosia-2s-hueso.svg",
        img: "/images/celosia-foto-2s.png",
        imgLabel: "Foto de la celosía modelo 2S",
      },
      {
        nombre: "Lua",
        descripcion: "Medias lunas que juegan con la luz y la sombra. El modelo más cálido y orgánico.",
        imgReposo: "/brand/celosias/celosia-lua-hueso.svg",
        img: "/images/celosia-foto-lua.jpg",
        imgLabel: "Foto de la celosía modelo Lua",
      },
    ] satisfies TileItem[],
  },
  usos: {
    titulo: "Dónde se usa",
    // Selector por categoría + galería grande (UsosGallery). La foto principal
    // de cada categoría es real; el resto reutiliza fotos de detalle/textura
    // del banco de imágenes hasta tener más tomas por ambiente.
    categorias: [
      {
        nombre: "Interiores",
        descripcion: "Separá espacios sin cerrarlos ni oscurecerlos.",
        imagenes: [
          { src: "/images/celosia-divisor.png", alt: "Celosía cerámica dividiendo un living de un comedor" },
          { src: "/images/celosia-luz.png", alt: "Celosía cerámica en un muro, con la luz atravesando los vacíos" },
          { src: "/images/celosia-textura-lua.png", alt: "Detalle de la textura de una celosía modelo Lua" },
          { src: "/images/celosia-textura-petalo.png", alt: "Detalle de una celosía de módulos con forma de pétalo" },
          { src: "/images/celosia-textura-2s.png", alt: "Detalle de la textura ondulada de una celosía modelo 2S" },
        ],
      },
      {
        nombre: "Exteriores",
        descripcion: "Galerías, patios y quinchos con sombra y ventilación.",
        imagenes: [
          { src: "/images/celosia-exterior.png", alt: "Celosía cerámica en un patio exterior junto a un olivo" },
          { src: "/images/celosia-luz.png", alt: "Celosía cerámica en un muro, con la luz atravesando los vacíos" },
          { src: "/images/celosia-textura-lua.png", alt: "Detalle de la textura de una celosía modelo Lua" },
          { src: "/images/celosia-textura-petalo.png", alt: "Detalle de una celosía de módulos con forma de pétalo" },
          { src: "/images/celosia-textura-2s.png", alt: "Detalle de la textura ondulada de una celosía modelo 2S" },
        ],
      },
      {
        nombre: "Fachadas",
        descripcion: "Un frente con textura, privacidad y carácter.",
        imagenes: [
          { src: "/images/celosia-fachada.png", alt: "Gran paño de celosía cerámica en una fachada" },
          { src: "/images/celosia-luz.png", alt: "Celosía cerámica en un muro, con la luz atravesando los vacíos" },
          { src: "/images/celosia-textura-lua.png", alt: "Detalle de la textura de una celosía modelo Lua" },
          { src: "/images/celosia-textura-petalo.png", alt: "Detalle de una celosía de módulos con forma de pétalo" },
          { src: "/images/celosia-textura-2s.png", alt: "Detalle de la textura ondulada de una celosía modelo 2S" },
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
    /** Imagen de referencia (banco de imágenes) — reemplazar por foto real de instalación. */
    img: "/images/celosia-fachada.png",
    imgLabel: "Gran paño de celosía cerámica instalado en un muro",
  },
  cta: {
    titulo: "¿Te imaginás una celosía en tu proyecto?",
    subcopy: "Contanos qué querés dividir y te asesoramos con las piezas y la cantidad.",
    cta: ctaPresupuesto,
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
