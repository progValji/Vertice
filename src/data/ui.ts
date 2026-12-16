// Clases que se repiten en todo el sitio. Escritas completas para que Tailwind las detecte.
// Uso: class={`${BTN_PRIMARIO} mt-6 w-full`}
//
// Lenguaje visual (sale del logo: una mitad de la V en contorno, la otra sólida):
//   contorno = opcional, provisional, "antes"   ·   sólido = recomendado, hecho, "después"

/** Acción principal: sólido teal oscuro (blanco sobre #007E78 cumple AA en cualquier tamaño) */
export const BTN_PRIMARIO =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-vertice-teal-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-vertice-petrol";

/** Acción secundaria: contorno teal */
export const BTN_SECUNDARIO =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-vertice-teal bg-white px-6 py-2.5 font-semibold text-vertice-teal-dark transition-colors hover:bg-vertice-teal/10";

/** Acción principal sobre fondo petróleo */
export const BTN_CLARO =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-vertice-petrol transition-colors hover:bg-vertice-surface";

export const BTN_WHATSAPP =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3 font-semibold text-vertice-slate transition-colors hover:bg-[#1fbe5b]";

/** Título de sección (h2) */
export const H2 = "font-wide text-display-3 font-extrabold text-vertice-slate sm:text-display-2";

/** Título principal de página interior (h1) */
export const H1_INTERIOR = "font-wide text-display-3 font-extrabold text-vertice-slate sm:text-display-2 lg:text-display-1";

/** Párrafo de entrada bajo un título */
export const LEAD = "text-base leading-relaxed text-slate-600 sm:text-lead";

export const CONTENEDOR = "mx-auto max-w-6xl px-5 sm:px-6";
