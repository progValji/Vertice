// Datos del sitio que se editan en un solo lugar.

export const SITE_URL = "https://verticedigitalsolutions.com";
export const SITE_NAME = "Vértice — Digital Solutions";
export const EMAIL = "contacto@verticedigital.mx";

// Número de WhatsApp (52 + 10 dígitos, sin signos). Único lugar donde se define.
export const WHATSAPP_NUMBER = "522711239316";
export const WA_DEFAULT_TEXT = "Hola, quiero información sobre una página web para mi negocio.";

export const waUrl = (text: string = WA_DEFAULT_TEXT) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Cupos de la oferta de lanzamiento. Se actualiza a mano cuando se ocupe uno y se vuelve a publicar.
// Si llega a 0, el banner muestra "Cupos agotados" y se oculta el botón.
export const CUPOS_OFERTA = 3;
export const CUPOS_TOTAL = 3;

export const SOCIAL = {
  facebook: "https://www.facebook.com/share/1DhbvfYHjK/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/vertice_digitals?fqnt=bmtqZGFnczVmczhv",
};

export const NAV = [
  { href: "/giros", label: "Giros" },
  { href: "/paquetes", label: "Paquetes" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/diagnostico", label: "Diagnóstico" },
];
