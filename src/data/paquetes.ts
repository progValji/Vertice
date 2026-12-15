// Paquetes y precios. Única fuente para inicio, /paquetes, /giros y el cotizador de /diagnostico.
// Precios siempre "desde" (nunca rangos).

export interface Beneficio {
  texto: string;
  /** Si es un extra opcional (se muestra con "+" gris y una nota en negritas) */
  opcional?: string;
}

export interface Paquete {
  slug: "esencial" | "negocio-activo" | "escala";
  nombre: string;
  nombreCorto: string;
  recomendado?: boolean;
  /** Pago único, sin "Desde" (p. ej. "$3,500 MXN") */
  inicial: string;
  /** Mensualidad en MXN, sin "/ mes" (p. ej. "$550 MXN") */
  mensual: string;
  /** Mensualidad corta para textos compactos (p. ej. "$550") */
  mensualCorto: string;
  /** Una línea para la tarjeta de inicio */
  resumen: string;
  /** Continúa la frase "Ideal para…" en /paquetes */
  idealPara: string;
  beneficios: Beneficio[];
  /** Descripción para la vista previa del cotizador */
  descripcionCotizador: string;
}

export const PAQUETES: Paquete[] = [
  {
    slug: "esencial",
    nombre: "Vértice Esencial",
    nombreCorto: "Esencial",
    inicial: "$3,500 MXN",
    mensual: "$550 MXN",
    mensualCorto: "$550",
    resumen: "Comercios locales, despachos y consultorios pequeños.",
    idealPara: "comercios locales, despachos, consultorios pequeños y servicios profesionales.",
    beneficios: [
      { texto: "Landing page de alto impacto (hasta 4 secciones)" },
      { texto: "Diseño 100 % adaptable a celulares y tablets" },
      { texto: "Botón directo a WhatsApp con mensaje personalizado" },
      { texto: "Mapa interactivo de Google Maps" },
      { texto: "Formulario de contacto y captura de clientes (vía WhatsApp)" },
    ],
    descripcionCotizador:
      "Landing page de alto impacto (hasta 4 secciones), diseño 100% móvil, botón directo a WhatsApp, mapa interactivo y formulario de contacto, con gestión mensual.",
  },
  {
    slug: "negocio-activo",
    nombre: "Vértice Negocio Activo",
    nombreCorto: "Negocio Activo",
    recomendado: true,
    inicial: "$5,500 MXN",
    mensual: "$850 MXN",
    mensualCorto: "$850",
    resumen: "Barberías, clínicas, restaurantes, gimnasios y spas.",
    idealPara: "barberías, clínicas dentales, restaurantes, gimnasios y spas.",
    beneficios: [
      { texto: "Sitio completo (hasta 6 secciones) orientado a conversión" },
      { texto: "Sistema de citas/reservas en línea o menú/catálogo digital" },
      { texto: "Galería visual de trabajos, instalaciones o platillos" },
      { texto: "Optimización local en Google (SEO local)" },
      { texto: "Versión bilingüe (Español / Inglés):", opcional: "opcional, costo a cotizar" },
    ],
    descripcionCotizador:
      "Sitio completo (hasta 6 secciones) con citas/reservas en línea o catálogo digital, galería visual, SEO local y gestión mensual activa.",
  },
  {
    slug: "escala",
    nombre: "Vértice Escala",
    nombreCorto: "Escala",
    inicial: "$9,500 MXN",
    mensual: "$1,300 MXN",
    mensualCorto: "$1,300",
    resumen: "Empresas con venta directa, tiendas o varias sucursales.",
    idealPara: "empresas con venta directa, tiendas o varias sucursales.",
    beneficios: [
      { texto: "Tienda en línea (e-commerce) o catálogo avanzado" },
      { texto: "Integración con pasarela de pagos con tarjeta" },
      { texto: "Integración con redes sociales y canales de venta" },
      { texto: "Analítica de visitas y medición de conversiones" },
      { texto: "Automatización de prospectos y múltiples sucursales" },
    ],
    descripcionCotizador:
      "Tienda en línea o catálogo avanzado con pasarela de pagos, integración con redes sociales, analítica de visitas y automatización de prospectos.",
  },
];

/** Paquete preseleccionado en el cotizador */
export const PAQUETE_POR_DEFECTO = "negocio-activo";

export const paquete = (slug: Paquete["slug"]) => PAQUETES.find((p) => p.slug === slug)!;

/** "desde $5,500 MXN + $850/mes" */
export const precioCorto = (p: Paquete) => `desde ${p.inicial} + ${p.mensualCorto}/mes`;
