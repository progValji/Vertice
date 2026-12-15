// Giros comerciales. Única fuente para las tarjetas de inicio, las pestañas de /giros y el cotizador.
import type { IconName } from "./iconos";
import type { Paquete } from "./paquetes";

export interface Giro {
  /** Se usa en /giros#id, en ?giro=id del cotizador y en los ids de pestaña/panel */
  id: string;
  /** Texto de la pestaña y de la tarjeta de inicio */
  nombre: string;
  icono: IconName;
  etiqueta: string;
  titulo: string;
  descripcion: string;
  beneficios: { titulo: string; texto: string; nota?: string }[];
  /** Uno o dos paquetes sugeridos */
  sugeridos: Paquete["slug"][];
  notaSugerido?: string;
  waText: string;
  cta: string;
  /** Opción del selector "Giro comercial" en /diagnostico */
  opcionCotizador: string;
}

export const GIROS: Giro[] = [
  {
    id: "clinicas",
    nombre: "Consultorios y clínicas",
    icono: "corazon",
    etiqueta: "Salud • Odontología • Especialidades médicas",
    titulo: "Confianza clínica, agenda ordenada y atención bilingüe",
    descripcion:
      "Ideal para consultorios dentales, clínicas médicas y especialistas que quieren proyectar autoridad profesional, explicar sus tratamientos con claridad y evitar saturación en recepción.",
    beneficios: [
      { titulo: "Agenda de citas en línea:", texto: "solicitud de valoración por horario y especialidad, conectada a tu WhatsApp o calendario." },
      { titulo: "Fichas por especialidad:", texto: "ortodoncia, implantes, limpiezas o consultas generales explicadas paso a paso." },
      {
        titulo: "Opción bilingüe (Español / Inglés):",
        texto: "pensada para atraer pacientes internacionales y turismo médico/dental.",
        nota: "(Opcional, costo a cotizar.)",
      },
    ],
    sugeridos: ["negocio-activo"],
    waText: "Hola, me interesa una página web para mi consultorio o clínica.",
    cta: "Cotizar web para clínica o consultorio →",
    opcionCotizador: "Consultorio Dental / Clínica Médica",
  },
  {
    id: "barberias",
    nombre: "Barberías y estéticas",
    icono: "tijeras",
    etiqueta: "Barberías • Salones • Spas",
    titulo: "Reservas puntuales y catálogo de servicios",
    descripcion:
      "Deja de depender de enlaces genéricos o mensajes sin responder mientras atiendes en silla. Organiza tus turnos y muestra la calidad de tu trabajo con marca propia.",
    beneficios: [
      { titulo: "Reservas en línea:", texto: "el cliente elige servicio, barbero o especialista y horario disponible." },
      { titulo: "Catálogo de cortes, paquetes y productos:", texto: "precios claros, faciales, ceras o líneas de cuidado capilar." },
      { titulo: "Ubicación y contacto directo:", texto: "Google Maps y WhatsApp a un toque para que los clientes nuevos lleguen fácil." },
    ],
    sugeridos: ["negocio-activo"],
    waText: "Hola, me interesa una página web para mi barbería o estética.",
    cta: "Cotizar web para barbería o estética →",
    opcionCotizador: "Barbería / Estética / Spa",
  },
  {
    id: "restaurantes",
    nombre: "Restaurantes y cafeterías",
    icono: "cubiertos",
    etiqueta: "Restaurantes • Cafeterías • Bares y banquetes",
    titulo: "Menú digital siempre vigente y ubicación exacta",
    descripcion:
      "Olvídate de los PDF pesados o menús desactualizados en redes. Mantén tus platillos, precios y promociones de temporada al día cada mes.",
    beneficios: [
      { titulo: "Menú digital editable cada mes:", texto: "actualizamos tarifas, platillos especiales y horarios dentro de tus 4 cambios mensuales." },
      { titulo: "Botón directo de reservación y eventos:", texto: "ideal para mesas familiares, desayunos buffet o cotización de banquetes." },
      { titulo: "Promociones y mapa interactivo:", texto: "guía a tus clientes hasta tu puerta desde Google Maps." },
    ],
    sugeridos: ["negocio-activo"],
    waText: "Hola, me interesa una página web para mi restaurante o cafetería.",
    cta: "Cotizar web para restaurante o cafetería →",
    opcionCotizador: "Restaurante / Cafetería",
  },
  {
    id: "despachos-comercios",
    nombre: "Despachos, gimnasios y comercios",
    icono: "maletin",
    etiqueta: "Despachos • Gimnasios • Empresas y tiendas",
    titulo: "Solidez profesional, membresías y captación de clientes",
    descripcion:
      "Ya seas un despacho contable o jurídico, un gimnasio con planes mensuales o una tienda con venta directa, construimos una plataforma sólida para cerrar más ventas.",
    beneficios: [
      { titulo: "Páginas corporativas:", texto: "presenta tu trayectoria y servicios con un diseño serio y profesional." },
      { titulo: "Planes, membresías y catálogos:", texto: "desde tablas comparativas de servicios hasta tiendas en línea completas." },
      { titulo: "Solicitud de asesoría por WhatsApp:", texto: "formularios y botones que te conectan con tus clientes de inmediato." },
    ],
    sugeridos: ["esencial", "escala"],
    notaSugerido: "(según si necesitas tienda en línea)",
    waText: "Hola, me interesa una página web para mi despacho, gimnasio o comercio.",
    cta: "Cotizar web para mi negocio →",
    opcionCotizador: "Despacho / Servicios Profesionales",
  },
];

/** Pestaña abierta por defecto en /giros */
export const GIRO_POR_DEFECTO = "clinicas";

/** Opciones del selector "Giro comercial" en /diagnostico */
export const OPCIONES_GIRO = [
  ...GIROS.map((g) => g.opcionCotizador),
  "Gimnasio / Bienestar",
  "Comercio / Tienda en Línea",
  "Otro giro comercial",
];
