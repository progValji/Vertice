# Vértice — Digital Solutions · Guía completa para construir el sitio web

> **Para el agente de IA que lea esto:** este documento es la fuente única de verdad. Contiene el stack, la estructura de archivos, el diseño (colores, tipografías, componentes), el texto exacto de cada página, el comportamiento del JavaScript, el SEO y el despliegue. Constrúyelo tal como está descrito. Todo lo marcado como **`PENDIENTE`** es un dato que el dueño aún no tiene: déjalo como placeholder visible y fácil de reemplazar, **no lo inventes**.

---

## 0. Reglas para el agente (léelas primero)

1. **Idioma:** todo el contenido en español de México (`<html lang="es-MX">`). Usa acentos y signos de apertura (¿ ¡) correctamente.
2. **Mobile-first.** La mayoría de los clientes entrará desde el celular. Diseña primero para 375 px de ancho y luego escala. Cada página debe sentirse corta en el celular.
3. **No inventes** testimonios, clientes, trabajos, cifras, reseñas, teléfonos ni logos de clientes. Todavía no hay trabajos reales.
4. **No uses el CDN de Tailwind** (`cdn.tailwindcss.com`). Compila el CSS con Tailwind CLI (sección 2).
5. **Sin frameworks de JavaScript.** HTML + Tailwind + un archivo `main.js` pequeño.
6. **Cada página es un archivo HTML real** (no un solo bloque incrustado), con su propio `<title>`, meta description y etiquetas Open Graph, para que Google las indexe.
7. **El encabezado, el menú móvil, el pie de página y el botón flotante de WhatsApp son idénticos en todas las páginas.** Al editar uno, edita los 6 archivos (sección 11, lista de verificación).
8. **El número de WhatsApp es un placeholder** hasta que el dueño lo entregue. Debe definirse en **un solo lugar** (sección 3.2).
9. **No prometas lo que el negocio no ofrece.** Los textos de condiciones (cancelación, dominio, oferta) de la sección 4 son los reales. No los suavices ni los cambies.
10. **Espacio para logo:** donde diga `[LOGO]` deja un recuadro reservado con el tamaño indicado (sección 5.6). No dibujes ni inventes un logo.

---

## 1. Resumen del negocio

| Dato | Valor |
|---|---|
| Nombre comercial | **Vértice — Digital Solutions** (se escribe "Vértice" con tilde) |
| Qué vende | Páginas web para negocios locales + una mensualidad que incluye dominio, hosting, seguridad y actualizaciones |
| Dónde trabajan | **Orizaba y Córdoba, Veracruz**; atención a todo México |
| Dominio del sitio | `verticedigitalsolutions.com`, sin `www` (comprado en Hostinger, **solo dominio, sin hosting**). El correo sigue siendo `contacto@verticedigital.mx` |
| Correo | `contacto@verticedigital.mx` (**PENDIENTE confirmar que el buzón esté activo**) |
| WhatsApp | **PENDIENTE** (formato: `52` + 10 dígitos, sin signos) |
| Integrantes | **Axel Gabriel Aguilar Martínez** (atención a clientes y ventas) y **Osvaldo Uriel Valdivia Jiménez** (programación y desarrollo web). Nombre corto en el sitio: **Axel Aguilar** y **Osvaldo Valdivia** |
| Cliente ideal | Dueños de barberías, estéticas, consultorios y clínicas, restaurantes y cafeterías, despachos, gimnasios y comercios locales |
| Canal de conversión | **WhatsApp** (no hay formulario con envío a servidor ni base de datos) |
| Año del copyright | 2026 |

**Objetivo del sitio:** que un dueño de negocio, desde su celular, entienda en menos de 30 segundos qué hacemos, vea precios claros, confíe en quienes están detrás y nos escriba por WhatsApp.

**Tono:** cercano, claro y profesional. Habla de resultados (más citas, más clientes, aparecer en Google), no de tecnicismos. Tutea al cliente.

---

## 2. Stack técnico

- **HTML5 + Tailwind CSS** compilado con **Tailwind CLI** (sin CDN).
- **JavaScript vanilla** en `assets/js/main.js` (sin dependencias).
- **Fuentes:** Google Fonts (Montserrat 600/700/800 y Plus Jakarta Sans 400/500/600/700/800), con `display=swap` y `preconnect`.
- **Íconos:** SVG en línea (estilo de trazo, 24×24, `stroke-width` 2). Sin librerías de íconos.
- **Hosting:** **Netlify** (plan gratuito). El dominio se queda en Hostinger y solo se apunta el DNS (sección 12).
- **Control de versiones:** repositorio en GitHub conectado a Netlify (despliegue automático al hacer push).

### 2.1 Estructura de archivos

```
verticedigital/
├── index.html                  → /
├── paquetes/index.html         → /paquetes
├── giros/index.html            → /giros   (con #barberias, #clinicas, #restaurantes, #despachos-comercios)
├── nosotros/index.html         → /nosotros
├── diagnostico/index.html      → /diagnostico
├── privacidad/index.html       → /privacidad
├── 404.html
├── robots.txt
├── sitemap.xml
├── netlify.toml
├── package.json
├── tailwind.config.js
├── assets/
│   ├── css/
│   │   ├── input.css           (fuente: directivas de Tailwind + estilos propios)
│   │   └── output.css          (generado; se sube compilado y minificado)
│   ├── js/main.js
│   └── img/
│       ├── logo-icon.svg       (PENDIENTE: lo entrega el dueño)
│       ├── logo-full.svg       (PENDIENTE)
│       ├── favicon.svg         (PENDIENTE)
│       ├── apple-touch-icon.png (180×180, PENDIENTE)
│       ├── og-cover.jpg        (1200×630)
│       ├── axel.webp           (PENDIENTE, mientras tanto recuadro provisional)
│       └── osvaldo.webp        (PENDIENTE, mientras tanto recuadro provisional)
└── README.md
```

> No hay `/trabajos` ni `/servicios`. Los "servicios" son los 3 pasos del inicio y no necesitan página propia. `/trabajos` se creará cuando existan los primeros casos reales.

### 2.2 `package.json`

```json
{
  "name": "verticedigital",
  "private": true,
  "scripts": {
    "dev": "tailwindcss -i ./assets/css/input.css -o ./assets/css/output.css --watch",
    "build": "tailwindcss -i ./assets/css/input.css -o ./assets/css/output.css --minify"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0"
  }
}
```

### 2.3 `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        display: ["Montserrat", "sans-serif"],
      },
      colors: {
        vertice: {
          slate: "#0F172A",
          petrol: "#163F53",
          teal: "#009992",
          tealDark: "#007E78",
          emerald: "#10B981",
          surface: "#F8FAFC",
        },
      },
      boxShadow: {
        soft: "0 12px 32px -8px rgba(15, 23, 42, 0.08)",
        card: "0 4px 20px -2px rgba(15, 23, 42, 0.05)",
        tealGlow: "0 10px 25px -5px rgba(0, 153, 146, 0.28)",
      },
    },
  },
  plugins: [],
};
```

### 2.4 `assets/css/input.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: "Plus Jakarta Sans", sans-serif;
  color: #0F172A;
  background-color: #FFFFFF;
  overflow-x: hidden;
}

/* Marca: "VÉRTICE" en Montserrat y "DIGITAL SOLUTIONS" espaciado */
.brand-wordmark { font-family: "Montserrat", sans-serif; letter-spacing: -0.02em; }
.brand-submark  { font-family: "Plus Jakarta Sans", sans-serif; letter-spacing: 0.24em; }

/* Fondo de puntos del hero */
.hero-grid-pattern {
  background-image: radial-gradient(#CBD5E1 1px, transparent 1px);
  background-size: 28px 28px;
}

/* Animación suave de paneles */
.tab-panel { animation: fadeSlideUp 0.28s ease-out forwards; }
@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Respeta usuarios que reducen movimiento */
@media (prefers-reduced-motion: reduce) {
  .tab-panel { animation: none; }
  html { scroll-behavior: auto; }
}

html { scroll-behavior: smooth; scroll-padding-top: 88px; }
```

### 2.5 `netlify.toml`

```toml
[build]
  command = "npm run build"
  publish = "."

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    X-Frame-Options = "DENY"

[[redirects]]
  from = "https://www.verticedigitalsolutions.com/*"
  to = "https://verticedigitalsolutions.com/:splat"
  status = 301
  force = true
```

> Netlify sirve `paquetes/index.html` como `/paquetes` automáticamente. Usa siempre enlaces **sin** `.html` y **con** barra inicial (`/paquetes`, `/giros#barberias`).

---

## 3. Configuración compartida

### 3.1 Datos globales (úsalos igual en todas las páginas)

| Clave | Valor |
|---|---|
| `WHATSAPP_NUMBER` | `52XXXXXXXXXX` **PENDIENTE** |
| `EMAIL` | `contacto@verticedigital.mx` |
| `CUPOS_OFERTA` | `3` (de 3). Se actualiza a mano cuando se ocupe uno. |
| `SITE_URL` | `https://verticedigitalsolutions.com` |

### 3.2 Cómo se maneja el número de WhatsApp

En `assets/js/main.js` define **una sola constante**:

```js
const WHATSAPP_NUMBER = "52XXXXXXXXXX"; // PENDIENTE: reemplazar por el número real (52 + 10 dígitos)
```

Todos los enlaces a WhatsApp llevan `data-wa` en lugar de un `href` fijo. El script arma el `href` al cargar:

```html
<a data-wa data-wa-text="Hola, quiero información sobre una página web para mi negocio." class="...">Escríbenos</a>
```

```js
document.querySelectorAll("[data-wa]").forEach(a => {
  const text = a.dataset.waText || "Hola, quiero información sobre una página web para mi negocio.";
  a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  a.target = "_blank";
  a.rel = "noopener";
});
```

Mientras el número sea el placeholder, deja un comentario `<!-- PENDIENTE WhatsApp -->` en `main.js` y **no** publiques el sitio sin reemplazarlo.

---

## 4. Condiciones comerciales (texto oficial, no modificar)

- **Modelo de cobro:** pago único de arranque (diseño y lanzamiento) + póliza de gestión mensual.
- **Precios** siempre con la palabra **"desde"**, nunca como rango:

| Paquete | Pago inicial (único) | Gestión mensual |
|---|---|---|
| Vértice Esencial | desde **$3,500 MXN** | **$550 MXN / mes** |
| Vértice Negocio Activo ★ Recomendado | desde **$5,500 MXN** | **$850 MXN / mes** |
| Vértice Escala | desde **$9,500 MXN** | **$1,300 MXN / mes** |

- **Tiempo de entrega:** 7 a 12 días hábiles.
- **Sin plazo mínimo.** El cliente cancela avisando con **una semana de anticipación**, sin penalización.
- **Al cancelar, la página se da de baja.**
- **Dominio:** se incluye **mientras el plan esté activo** y queda registrado por Vértice. Si el cliente quiere quedarse con él, existe la opción de **transferírselo mediante un pago único, a cotizar según el dominio**. **Nunca escribas "dominio a tu nombre" ni "dominio propio" como algo incluido.**
- **Hasta 4 actualizaciones de contenido al mes** (precios, menús, horarios, banners de temporada, fotos). Qué cuenta exactamente como "una actualización": **PENDIENTE definir**.
- **Oferta de lanzamiento:** **30 % de descuento en el pago inicial** para los **primeros 3 clientes**. A cambio, se pide un **testimonio** y **permiso para mostrar el trabajo** en el sitio. *(Supuesto: el descuento aplica solo al pago inicial, no a la mensualidad. Confirmar.)*
- **Reactivación** después de cancelar: **PENDIENTE**.
- **Métodos de pago:** **PENDIENTE**.

### 4.1 Qué incluye cada paquete

**Vértice Esencial** · *Ideal para comercios locales, despachos, consultorios pequeños y servicios profesionales.*
- Landing page de alto impacto (hasta 4 secciones)
- Diseño 100 % adaptable a celulares y tablets
- Botón directo a WhatsApp con mensaje personalizado
- Mapa interactivo de Google Maps
- Formulario de contacto y captura de clientes (vía WhatsApp)

**Vértice Negocio Activo** ★ · *Ideal para barberías, clínicas dentales, restaurantes, gimnasios y spas.*
- Sitio completo (hasta 6 secciones) orientado a conversión
- Sistema de citas/reservas en línea o menú/catálogo digital
- Galería visual de trabajos, instalaciones o platillos
- Optimización local en Google (SEO local)
- Versión bilingüe (Español / Inglés): **opcional, costo a cotizar**

**Vértice Escala** · *Ideal para empresas con venta directa, tiendas o varias sucursales.*
- Tienda en línea (e-commerce) o catálogo avanzado
- Integración con pasarela de pagos con tarjeta
- Integración con redes sociales y canales de venta
- Analítica de visitas y medición de conversiones
- Automatización de prospectos y múltiples sucursales

**Incluido cada mes en todos los paquetes (póliza de gestión):**
- Dominio mientras el plan esté activo
- Hosting de alta velocidad
- Certificado SSL (candado HTTPS)
- Soporte prioritario por WhatsApp
- Hasta 4 actualizaciones de contenido al mes

---

## 5. Sistema de diseño

> **Rediseño (diciembre 2026).** Esta sección reemplaza el sistema anterior (eyebrows en mayúsculas, palabra del H1 en teal, tarjetas con sombra, degradados, "★ Recomendado", fondo de puntos). Las clases reales viven en `src/data/ui.ts` y `src/styles/global.css`.

### 5.0 Idea central: contorno y sólido

El logo es una "V" con una mitad **en contorno** (trazo teal) y otra **sólida** (petróleo). Eso es lo que vende Vértice: tu negocio hoy es un contorno (existe, pero en internet no se ve) y lo convertimos en algo sólido y encontrable. Todo el sitio usa ese lenguaje, y **siempre significa algo**:

| Tratamiento | Significa | Ejemplos |
|---|---|---|
| **Contorno** teal de 2 px | Opcional, secundario, una opción más | Botón secundario, paquetes Esencial y Escala, pestañas inactivas, caja "Paquete sugerido", hoja de propuesta del cotizador |
| **Contorno punteado** gris | Provisional, "antes", todavía no existe | Panel "Solo con redes sociales", "Demo próximamente", casilla de la oferta sin marcar |
| **Sólido** petróleo o teal oscuro | Recomendado, hecho, "después" | Botón principal, Negocio Activo, pestaña activa, totales del cotizador, franja de la oferta, pie |

No uses contorno o sólido como decoración: si no encaja en una de esas tres filas, usa texto normal sobre blanco.

### 5.1 Paleta de colores

La paleta es la del logo y no cambia. Lo que cambia es el papel de cada color:

| Nombre | Hex | Uso |
|---|---|---|
| **Petróleo** | `#163F53` | Superficie oscura principal (es la mitad sólida del logo): paquete recomendado, pestaña activa, totales, oferta, pie |
| **Teal** | `#009992` | **Solo trazos**: contornos, subrayado de la página actual, foco del teclado, íconos grandes. Nunca texto chico |
| **Teal oscuro** | `#007E78` | Fondo del botón principal, bloque "Con tu página" y **todo el texto chico de acento** |
| **Slate** | `#0F172A` | Texto principal |
| **Superficie** | `#F8FAFC` | Fondos de sección alternos |
| **Esmeralda** | `#10B981` | Solo palomitas ✓ y el punto de estado |
| Slate 600 | `#475569` | Párrafos y etiquetas secundarias (no uses slate 400/500 para texto sobre blanco) |
| Slate 200 / 300 | `#E2E8F0` / `#CBD5E1` | Divisores y contornos neutros |

**Contraste:**
- Blanco sobre `#007E78` ≈ 4.9:1 → cumple AA a cualquier tamaño. Por eso el botón principal es teal oscuro y no teal.
- `#007E78` sobre blanco ≈ 4.9:1 → para enlaces, roles y etiquetas chicas. **No** lo pongas sobre fondo teal translúcido (baja a ~4.3:1); usa fondo blanco con contorno teal.
- Sobre petróleo usa blanco, `slate-200`/`slate-300` o `emerald-200`.

### 5.2 Tipografía

- **Una sola familia: Archivo** (variable, ejes de peso y ancho), servida desde el propio sitio con la API de fuentes de Astro (`astro.config.mjs` → `src/assets/fonts/`, licencia OFL). No se carga Google Fonts.
- **Títulos:** Archivo **expandida** (`font-wide` = `font-stretch: 118%`) en peso 800. Hace eco del "VÉRTICE" ancho del logo. El H1 va completo en slate, **sin palabras resaltadas**.
- **Texto:** Archivo de ancho normal, 400–600.
- **Escala 1.25** (tokens de `@theme`): `text-base` 16 · `text-lead` 20 · `text-title` 25 · `text-display-3` 31 · `text-display-2` 39 · `text-display-1` 49.
  - H1 de inicio: `display-3` → `display-2` (sm) → `display-1` (lg). H1 de páginas interiores: constante `H1_INTERIOR`.
  - H2 de sección: constante `H2` (`display-3` → `display-2`).
  - H3: `text-title font-bold` o `text-lg font-bold`.
  - Párrafo de entrada: constante `LEAD` (`text-base sm:text-lead text-slate-600`). Renglones de menos de 80 caracteres (`max-w-2xl`).
- **Sin mayúsculas espaciadas** en ninguna etiqueta del sitio; solo el "DIGITAL SOLUTIONS" del logo las usa. Las etiquetas pequeñas van en `text-sm font-semibold`, en oración normal.
- **Sin eyebrows** sobre los títulos.

### 5.3 Formas, espaciado y sombras

- Contenedor: constante `CONTENEDOR` (`max-w-6xl mx-auto px-5 sm:px-6`). Contenido alineado a la izquierda; solo el cierre de cada página va centrado.
- Secciones: `py-14 sm:py-20`, alternando blanco y `bg-vertice-surface`.
- Esquinas según jerarquía (el logo es todo ángulo): botones y campos `rounded-md` (6 px), paneles y tarjetas `rounded-xl` (12 px), solo las búsquedas (hero y giros del inicio) son `rounded-full`.
- **Sin sombras** en tarjetas: la jerarquía la dan contorno y relleno. La única sombra (`shadow-soft`) es la de la barra de búsqueda del hero y los botones flotantes.
- Objetivo táctil mínimo: **44 × 44 px**.

### 5.4 Componentes

- **Botones** (`src/data/ui.ts`): `BTN_PRIMARIO` (sólido teal oscuro, hover petróleo), `BTN_SECUNDARIO` (contorno teal), `BTN_CLARO` (blanco, para fondos petróleo), `BTN_WHATSAPP` (verde `#25D366`, texto slate). **Sin "→"** al final del texto.
- **Paquetes** (`TarjetaPaquete`, `TarjetaPaqueteResumen`): el recomendado es sólido petróleo con la palabra "Recomendado" en `emerald-200`; los demás, contorno teal. Todos llevan borde de 2 px para medir lo mismo. "Desde" va chico junto al monto grande.
- **Pestañas de `/giros`:** activa sólida petróleo; inactivas contorno gris que pasa a teal al pasar el cursor. Llevan el ícono del giro.
- **Lista con ✓** (`ItemCheck`): círculo esmeralda claro con ✓ teal oscuro; los extras opcionales llevan un "+" en contorno.
- **Preguntas frecuentes:** `<details>` nativos separados por divisores (sin tarjetas), con un "+" en círculo de contorno que se rellena y rota al abrir.
- **Hero del inicio:** ilustración fija (sin animación) de una búsqueda "barbería en Orizaba" y el resultado "Tu negocio" en sólido petróleo, con un contorno teal desplazado detrás (las dos mitades de la V). Botones ilustrativos: Sitio web · Cómo llegar · WhatsApp. Es decorativa (`aria-hidden`) con un `figcaption` solo para lectores de pantalla.
- **Oferta** (`BannerOferta`): franja sólida petróleo; en escritorio su borde derecho se corta con el ángulo de la V (`.corte-v`). Es el único lugar donde se usa esa diagonal.
- **Cotizador:** la vista previa es una **hoja de propuesta** blanca con contorno teal y los montos en un bloque sólido petróleo al final.
- **Fotos provisionales (Nosotros):** cuadrado sólido petróleo con las iniciales en Archivo expandida y el contorno teal desplazado detrás. Comentario `<!-- PENDIENTE: foto real, 800×800, webp -->`.
- **404:** el "404" va solo en contorno teal (la página "no está construida").

### 5.5 Íconos (SVG de trazo)
Están en `src/data/iconos.ts` y se usan con `<Icon name="…" />`: check, más, flecha, buscar, ubicación, globo, navegar, casa, copiar, escudo, candado, mensaje, reloj, tendencia, refrescar, los cuatro de giros, etc. El de WhatsApp es `<IconWhatsApp />`.

### 5.6 Logo

Los archivos finales están en `public/assets/img/logos/` (`-claro` para fondo claro, `-oscuro` para fondo oscuro). El imagotipo ya incluye "VÉRTICE / DIGITAL SOLUTIONS" en trazos, así que no se escribe como texto ni se carga Montserrat.

### 5.7 Movimiento

- **Ninguna animación al cargar** la página. El hero es fijo.
- Solo hay movimiento como respuesta a una acción: el panel de la pestaña al cambiar de giro, el "+" de las preguntas frecuentes y los cambios de color al pasar el cursor.
- Con `prefers-reduced-motion` se quitan las transiciones.

---

## 6. Componentes globales (en todas las páginas)

Son componentes de Astro y se editan **una sola vez** (`src/components/`).

### 6.1 Encabezado (`Header.astro`)
- Fijo arriba (`sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200`).
- Izquierda: imagotipo claro.
- Escritorio (≥ 1024 px): **Giros**, **Paquetes**, **Nosotros**, **Diagnóstico** y botón principal **"Cotizar Proyecto"** → `/diagnostico`.
- Celular: botón hamburguesa (`aria-expanded`, `aria-controls`) que despliega el menú con los mismos enlaces y el botón. Se cierra al tocar un enlace o con Escape.
- La página actual lleva `aria-current="page"` y un **subrayado teal de 2 px** (en el menú móvil, una barra teal a la izquierda). Se calcula solo.

### 6.2 Botón flotante de WhatsApp (`WhatsAppFlotante.astro`)
- `fixed` abajo a la derecha, círculo verde `#25D366` con el ícono blanco, `aria-label="Escribir por WhatsApp"`, con el mensaje por defecto `WA_DEFAULT_TEXT`.
- No debe tapar el botón principal del final de cada página: el `<main>` lleva `pb-24` en celular.

### 6.3 Pie de página (`Footer.astro`)
Fondo **petróleo** (`bg-vertice-petrol text-slate-200`).
- Imagotipo oscuro + lema: *"Creamos, gestionamos y hacemos crecer tu presencia digital."*
- Columna **Navegación:** Giros, Paquetes, Nosotros, Diagnóstico.
- Columna **Contacto:** "Orizaba y Córdoba, Veracruz" / "Atención a todo México" (dos renglones) y "Escribir por WhatsApp". **Síguenos:** Facebook e Instagram.
- Línea inferior: ` © <año> Vértice Digital Solutions. Todos los derechos reservados.` y enlace **Aviso de privacidad** → `/privacidad`.

---

## 7. Contenido y estructura de cada página

> Los textos entre comillas son **finales**. Los marcados **[BORRADOR]** pueden afinarse, pero respeta la idea.
>
> **Rediseño (diciembre 2026):** las indicaciones *visuales* de esta sección (eyebrows, palabra del H1 en teal, "tarjetas", "★ Recomendado", flechas "→" en botones, numeración 01/02/03, degradado de la oferta, "panel oscuro" del cotizador y la ventana de navegador del hero) quedan reemplazadas por las secciones 5 y 6. Los textos siguen siendo los mismos, con estas excepciones de presentación: no hay eyebrows; los botones no llevan "→"; las cadenas con "•" se muestran en partes (insignia del hero, dirección del pie, etiqueta de cada giro); la metodología se numera 1, 2, 3.

### 7.1 Inicio — `/`

**Title:** `Páginas web para negocios en Orizaba y Córdoba | Vértice Digital Solutions`
**Description:** `Creamos, gestionamos y hacemos crecer tu presencia digital. Páginas web con WhatsApp, citas y gestión mensual para negocios en Orizaba, Córdoba y todo México.`
**Meta objetivo:** que sea corta: máximo **6–7 pantallas de celular** de largo.

**1. Hero**
- Insignia: "Agencia web • Orizaba, Córdoba y todo México"
- H1: "Convierte visitas en clientes reales con una **presencia digital** a la medida de tu negocio."  *(las dos palabras en teal)*
- Párrafo: "Creamos, gestionamos y hacemos crecer tu presencia digital para que tu negocio aparezca en Google, reciba citas todos los días y nunca pierda clientes por tener información desactualizada."
- Botón primario: **"Solicitar diagnóstico gratuito"** → `/diagnostico`
- Botón secundario: **"Ver paquetes y precios"** → `/paquetes`
- Tres datos en fila (en celular, apilados o scroll): "Listo en 7 a 12 días hábiles" · "Sin plazo mínimo" · "Dominio y hosting incluidos".
- Tarjeta lateral (solo escritorio; en celular se omite): ventana de navegador estilizada con barra `tunegocio.com.mx` y estado "ACTIVO", y tres beneficios: *Posicionamiento directo en Google · Reservas y contacto directo a WhatsApp · Gestión y actualización mensual activa.* (estática, sin interruptor).

**2. El problema** (fondo `surface`)
- Eyebrow: "¿Te suena familiar?"
- H2: "Si hoy dependes solo de redes sociales, estás perdiendo clientes"
- Tres tarjetas (con ícono):
  1. **Invisible en Google** — "Quien busca tus servicios en tu ciudad termina contratando a la competencia que sí tiene página formal."
  2. **Citas perdidas y preguntas repetidas** — "Horarios, precios y ubicación quedan enterrados entre publicaciones antiguas."
  3. **Dependes de plataformas de terceros** — "Perfiles genéricos o enlaces rotos que le restan formalidad a tu marca."
- Cierre (tarjeta esmeralda clara): "Con una página propia te encuentran en Google, reservan por WhatsApp y siempre ven tu información al día."

**3. Cómo trabajamos**
- Eyebrow: "Nuestra metodología" · H2: "Creamos, gestionamos y hacemos crecer tu presencia digital"
- Tres pasos, cada uno en 2 líneas máximo:
  - **01 · Creamos** — "Un sitio rápido, moderno y adaptable a celular, conectado a tu WhatsApp, Google Maps, catálogo o citas en línea."
  - **02 · Gestionamos** — "Nos encargamos del dominio, hosting, seguridad y hasta 4 actualizaciones al mes. Tú atiendes tu negocio."
  - **03 · Hacemos crecer** — "Optimizamos tu visibilidad en búsquedas locales de Google e integramos herramientas para captar clientes."

**4. Giros** (fondo `surface`)
- H2: "Adaptado a tu tipo de negocio"
- Cuatro tarjetas pulsables (2×2 en celular), cada una con ícono, nombre y flecha:
  - "Consultorios y clínicas" → `/giros#clinicas`
  - "Barberías y estéticas" → `/giros#barberias`
  - "Restaurantes y cafeterías" → `/giros#restaurantes`
  - "Despachos, gimnasios y comercios" → `/giros#despachos-comercios`

**5. Paquetes (resumen)**
- H2: "Precios claros, sin sorpresas" · párrafo: "Un pago único para crear tu página y una mensualidad para mantenerla activa, segura y actualizada."
- Tres tarjetas compactas (en celular, apiladas o carrusel horizontal con `snap-x`): nombre, para quién (1 línea), **"Desde $X MXN"** + **"$Y MXN / mes"**, botón **"Ver detalle"** → `/paquetes#esencial` | `#negocio-activo` | `#escala`. Negocio Activo con etiqueta "★ Recomendado".

**6. Oferta de lanzamiento** (banner oscuro, `bg-gradient-to-br from-vertice-slate to-vertice-petrol`, texto blanco)
- Etiqueta: "Oferta de lanzamiento"
- Título: "Obten desde un 30% a 35% descuento en tu pago inicial"
- Texto: "Solo para nuestros primeros 3 clientes. A cambio, te pedimos un testimonio y tu permiso para mostrar el trabajo en este sitio."
- Línea de cupos: "Cupos disponibles: **3 de 3**" *(editable a mano; si llegan a 0, cambia a "Cupos agotados" y oculta el botón. No simules escasez.)*
- Botón: **"Quiero la oferta"** → `/diagnostico?oferta=1`

**7. Quiénes somos (mini)**
- H2: "Aquí no hay intermediarios"
- Texto: "Somos Axel y Osvaldo, de Orizaba y Córdoba. Quien te atiende es quien diseña y mantiene tu página."
- Dos recuadros de foto provisionales (5.7) con nombre y rol. Enlace "Conócenos" → `/nosotros`.

**8. Cierre**
- H2: "¿Listo para que tu negocio se vea en Google?"
- Botón primario: "Solicitar diagnóstico gratuito" → `/diagnostico`; secundario: "Escribir por WhatsApp" (`data-wa`).

---

### 7.2 Giros — `/giros`

**Title:** `Páginas web por tipo de negocio: barberías, clínicas, restaurantes | Vértice`
**Description:** `Mira cómo estructuramos tu página web según tu giro: consultorios, barberías, restaurantes, despachos, gimnasios y comercios en Orizaba y Córdoba.`

**Comportamiento:** una sola página con un **selector de pestañas** arriba y **un solo panel visible a la vez**. La pestaña se controla con el hash de la URL (`#clinicas`, `#barberias`, `#restaurantes`, `#despachos-comercios`):
- Al cargar, lee `location.hash`; si no hay, abre `#clinicas`.
- Al elegir una pestaña, actualiza el hash con `history.replaceState` y no hagas scroll brusco.
- Escucha `hashchange` para que los enlaces de otras páginas funcionen.
- Pestañas con `role="tablist"`, `role="tab"`, `aria-selected`, y paneles con `role="tabpanel"`.

Encabezado: eyebrow "Soluciones versátiles" · H1: "Adaptado a cualquier giro comercial" · texto: "Cada negocio necesita algo distinto. Elige el tuyo y mira cómo estructuramos tu página."

Cada panel tiene: eyebrow del giro, H2, párrafo, 3 puntos con ✓, una caja "Paquete sugerido" y un botón de WhatsApp con mensaje prellenado. **No incluyas la "vista previa de estructura" duplicada del sitio anterior.** En su lugar, reserva un recuadro punteado con el texto "Demo próximamente" (comentario `<!-- PENDIENTE: demo del giro -->`).

**`#clinicas` — Consultorios y clínicas** · *Salud • Odontología • Especialidades médicas*
- H2: "Confianza clínica, agenda ordenada y atención bilingüe"
- Párrafo: "Ideal para consultorios dentales, clínicas médicas y especialistas que quieren proyectar autoridad profesional, explicar sus tratamientos con claridad y evitar saturación en recepción."
- ✓ **Agenda de citas en línea:** solicitud de valoración por horario y especialidad, conectada a tu WhatsApp o calendario.
- ✓ **Fichas por especialidad:** ortodoncia, implantes, limpiezas o consultas generales explicadas paso a paso.
- ✓ **Opción bilingüe (Español / Inglés):** pensada para atraer pacientes internacionales y turismo médico/dental. *(Opcional, costo a cotizar.)*
- Paquete sugerido: **Vértice Negocio Activo** — desde $5,500 MXN + $850/mes
- Botón: "Cotizar web para clínica o consultorio →" · mensaje: "Hola, me interesa una página web para mi consultorio o clínica."

**`#barberias` — Barberías y estéticas** · *Barberías • Salones • Spas*
- H2: "Reservas puntuales y catálogo de servicios"
- Párrafo: "Deja de depender de enlaces genéricos o mensajes sin responder mientras atiendes en silla. Organiza tus turnos y muestra la calidad de tu trabajo con marca propia."
- ✓ **Reservas en línea:** el cliente elige servicio, barbero o especialista y horario disponible.
- ✓ **Catálogo de cortes, paquetes y productos:** precios claros, faciales, ceras o líneas de cuidado capilar.
- ✓ **Ubicación y contacto directo:** Google Maps y WhatsApp a un toque para que los clientes nuevos lleguen fácil.
  *(Se quitó "recordatorios automáticos" porque ningún paquete lo incluye.)*
- Paquete sugerido: **Vértice Negocio Activo** — desde $5,500 MXN + $850/mes
- Botón: "Cotizar web para barbería o estética →" · mensaje: "Hola, me interesa una página web para mi barbería o estética."

**`#restaurantes` — Restaurantes y cafeterías** · *Restaurantes • Cafeterías • Bares y banquetes*
- H2: "Menú digital siempre vigente y ubicación exacta"
- Párrafo: "Olvídate de los PDF pesados o menús desactualizados en redes. Mantén tus platillos, precios y promociones de temporada al día cada mes."
- ✓ **Menú digital editable cada mes:** actualizamos tarifas, platillos especiales y horarios dentro de tus 4 cambios mensuales.
- ✓ **Botón directo de reservación y eventos:** ideal para mesas familiares, desayunos buffet o cotización de banquetes.
- ✓ **Promociones y mapa interactivo:** guía a tus clientes hasta tu puerta desde Google Maps.
- Paquete sugerido: **Vértice Negocio Activo** — desde $5,500 MXN + $850/mes
- Botón: "Cotizar web para restaurante o cafetería →" · mensaje: "Hola, me interesa una página web para mi restaurante o cafetería."

**`#despachos-comercios` — Despachos, gimnasios y comercios** · *Despachos • Gimnasios • Empresas y tiendas*
- H2: "Solidez profesional, membresías y captación de clientes"
- Párrafo: "Ya seas un despacho contable o jurídico, un gimnasio con planes mensuales o una tienda con venta directa, construimos una plataforma sólida para cerrar más ventas."
- ✓ **Páginas corporativas:** presenta tu trayectoria y servicios con un diseño serio y profesional.
- ✓ **Planes, membresías y catálogos:** desde tablas comparativas de servicios hasta tiendas en línea completas.
- ✓ **Solicitud de asesoría por WhatsApp:** formularios y botones que te conectan con tus clientes de inmediato.
- Paquete sugerido: **Esencial o Escala** (según si necesitas tienda en línea) — desde $3,500 MXN + $550/mes, o desde $9,500 MXN + $1,300/mes
- Botón: "Cotizar web para mi negocio →" · mensaje: "Hola, me interesa una página web para mi despacho, gimnasio o comercio."

Al final de la página: banner de oferta de lanzamiento (igual al de 7.1.6) y botón "Solicitar diagnóstico gratuito".

---

### 7.3 Paquetes — `/paquetes`

**Title:** `Paquetes y precios de páginas web | Vértice Digital Solutions`
**Description:** `Conoce nuestros paquetes: Esencial desde $3,500, Negocio Activo desde $5,500 y Escala desde $9,500, con gestión mensual de dominio, hosting y actualizaciones.`

**Estructura:**
1. **Encabezado:** eyebrow "Modelo comercial transparente" · H1 "Inversión transparente, sin sorpresas" · texto: "Lo dividimos en dos partes claras: un pago único para crear tu página y una mensualidad para mantenerla activa, segura y actualizada."
2. **Las dos partes** (2 tarjetas numeradas):
   - **1 · Pago único de arranque:** "Diseño y lanzamiento a medida. Incluye diseño visual con tu marca, redacción, adaptación a celular, conexión a WhatsApp y mapas, y la configuración inicial."
   - **2 · Gestión mensual:** "Mantenemos tu sitio en línea, seguro y al día con actualizaciones de precios, horarios, menús y fotos, con soporte prioritario."
3. **Los 3 paquetes** (ids de ancla: `esencial`, `negocio-activo`, `escala`). Cada tarjeta: nombre, "Ideal para…", **"Desde $X MXN"** como pago inicial (con la etiqueta "Pago único"), **"$Y MXN / mes"** (con la etiqueta "Gestión mensual"), la lista de qué incluye (sección 4.1) y el botón **"Seleccionar este paquete"** → `/diagnostico?paquete=esencial` | `negocio-activo` | `escala`. Negocio Activo destacado con "★ Recomendado". Nota debajo: "Los precios son desde. El precio final depende de las secciones y del contenido; te lo confirmamos en el diagnóstico gratuito."
4. **Qué cubre tu gestión mensual** (5 puntos con ✓, texto corto): Dominio incluido mientras tu plan esté activo · Hosting de alta velocidad · Certificado SSL activo · Soporte prioritario por WhatsApp · Hasta 4 actualizaciones de contenido al mes.
5. **Oferta de lanzamiento** (banner 7.1.6).
6. **Preguntas frecuentes** (`<details>`):
   - **¿Hay plazo mínimo o contrato forzoso?** "No. No hay plazo mínimo. Puedes cancelar cuando quieras avisando con una semana de anticipación, sin penalización."
   - **¿Qué pasa si cancelo?** "Tu página se da de baja al terminar el periodo. Si prefieres conservar tu dominio, puedes pedirnos transferírtelo."
   - **¿El dominio es mío?** "Mientras tu plan esté activo, el dominio está incluido y lo administramos nosotros. Si quieres quedarte con él, lo transferimos a tu nombre mediante un pago único, que se cotiza según el dominio."
   - **¿Cuánto tarda en estar lista mi página?** "Entre 7 y 12 días hábiles, según el paquete y qué tan rápido nos compartas tu información."
   - **¿Qué cuenta como una actualización?** "**[PENDIENTE definir]** Ejemplo: cambiar precios, horarios, menús, banners de temporada o fotos."
   - **¿Por qué no hacerla yo mismo con Wix u otra plataforma?** "[BORRADOR] Puedes, pero requiere tiempo y aprender la herramienta. Nosotros nos encargamos del diseño, de que aparezcas en Google y de mantenerla al día, para que tú te dediques a tu negocio."
   - **¿Puedo volver después de cancelar?** "**[PENDIENTE]**"
   - **¿Cómo pago?** "**[PENDIENTE: métodos de pago]**"
7. **Cierre:** botón "Solicitar diagnóstico gratuito" → `/diagnostico`.

---

### 7.4 Nosotros — `/nosotros`

**Title:** `Quiénes somos | Vértice Digital Solutions, Orizaba y Córdoba`
**Description:** `Somos Axel y Osvaldo, de Orizaba y Córdoba. Trato directo: quien te atiende es quien diseña y mantiene tu página web.`

> **Regla de honestidad:** somos dos personas y se dice tal cual. **Prohibido** escribir "nuestro equipo de expertos", "contamos con especialistas" o similares.

- H1: "Somos Axel y Osvaldo, de Orizaba y Córdoba"
- **[BORRADOR]** Párrafo: "Empezamos Vértice porque vimos que muchos negocios de la zona dependían solo de redes sociales y perdían clientes que los buscaban en Google. Trabajamos directamente con cada cliente: quien te atiende es quien diseña y mantiene tu página, sin intermediarios."
- **Dos tarjetas de persona** (recuadro de foto provisional 5.7):
  - **Axel Gabriel Aguilar Martínez** — *Atención a clientes y desarrollo de negocio.* "Te escucha, entiende lo que necesita tu negocio y te acompaña desde el primer mensaje."
  - **Osvaldo Uriel Valdivia Jiménez** — *Programación y desarrollo web.* "Diseña, programa y mantiene tu página para que cargue rápido y se vea bien en cualquier celular."
- **Nuestros compromisos** (3 tarjetas con ✓). Marca cada uno con `[CONFIRMAR]` en el código hasta que el dueño valide que puede cumplirlo:
  1. "Sin plazo mínimo ni penalización: cancelas con una semana de aviso."
  2. "Te respondemos por WhatsApp en menos de 24 horas hábiles." `[CONFIRMAR]`
  3. "Trabajamos desde Orizaba y Córdoba, y te atendemos en persona si lo necesitas." `[CONFIRMAR]`
- Banner de oferta de lanzamiento y botón **"Escríbenos por WhatsApp"** (`data-wa`).

---

### 7.5 Diagnóstico (cotizador) — `/diagnostico`

**Title:** `Diagnóstico gratuito y cotización en línea | Vértice Digital Solutions`
**Description:** `Cuéntanos de tu negocio y recibe al instante tu propuesta recomendada. Envíala por WhatsApp o cópiala con un clic.`

- Eyebrow: "Cotizador en tiempo real" · H1: "Solicita tu diagnóstico gratuito" · texto: "Completa los datos de tu negocio y mira al instante tu propuesta recomendada. Después envíala por WhatsApp o cópiala."
- **Diseño:** en escritorio, dos columnas (formulario a la izquierda, panel oscuro de vista previa a la derecha). **En celular, una columna:** primero el formulario, y la vista previa **debajo**, con un botón fijo inferior "Ver mi propuesta ↓" que hace scroll a ella.

**Campos del formulario** (`<form id="quote-form" onsubmit="return false;">`, etiquetas visibles `<label>`, no solo placeholder):

| Campo | Tipo | Valores |
|---|---|---|
| Nombre del negocio | texto (`id="input-business"`) | libre |
| Giro comercial | select (`id="input-industry"`) | Consultorio Dental / Clínica Médica · Barbería / Estética / Spa · Restaurante / Cafetería · Despacho / Servicios Profesionales · Gimnasio / Bienestar · Comercio / Tienda en Línea · Otro giro comercial |
| Ciudad | texto (`id="input-city"`) + botones rápidos | Orizaba · Córdoba · Fortín · Otra ciudad (este último enfoca el campo para escribir) |
| Paquete de interés | select (`id="input-package"`) | Vértice Esencial (desde $3,500 MXN + $550/mes) · **Vértice Negocio Activo — Recomendado (desde $5,500 MXN + $850/mes)** · Vértice Escala (desde $9,500 MXN + $1,300/mes). Valor por defecto: Negocio Activo |
| Objetivos (checkboxes `.goal-checkbox`) | casillas | Tener sitio web propio · Recibir citas o reservas en línea · Actualizar menú/precios cada mes · Aparecer en Google |
| Oferta de lanzamiento | casilla (`id="input-oferta"`) | "Quiero aplicar a la oferta de lanzamiento (30 % de descuento, primeros 3 clientes)" |

**Panel de vista previa** ("Diagnóstico preliminar", fondo oscuro):
- Nombre del negocio (por defecto "Tu Negocio") y etiqueta de ciudad (por defecto "Orizaba, Veracruz").
- Giro, paquete seleccionado y su descripción corta.
- **Inversión inicial estimada:** "Desde $X MXN" · "Pago único por diseño y lanzamiento".
- **Gestión mensual:** "$Y MXN / mes" · "Dominio, hosting, SSL y hasta 4 cambios al mes".
- Si la casilla de oferta está activa: línea "Incluye 30 % de descuento en el pago inicial (sujeto a cupo disponible)". **No calcules** el monto final; es una estimación.
- Objetivos como etiquetas (si no hay ninguno: "Selecciona al menos un objetivo").
- Aviso: "Esta es una estimación inicial. El precio final se confirma en el diagnóstico."
- Botones: **"Solicitar por WhatsApp"** (verde, enlace `data-wa` con el resumen) y **"Copiar resumen"**. Mensaje de éxito al copiar: "¡Resumen copiado! Listo para pegar y enviar."

**Datos por paquete** (objeto en `main.js`):

```js
const PACKAGE_DETAILS = {
  "Vértice Esencial": {
    initialPrice: "Desde $3,500 MXN",
    monthlyPrice: "$550 MXN / mes",
    description: "Landing page de alto impacto (hasta 4 secciones), diseño 100% móvil, botón directo a WhatsApp, mapa interactivo y formulario de contacto, con gestión mensual."
  },
  "Vértice Negocio Activo": {
    initialPrice: "Desde $5,500 MXN",
    monthlyPrice: "$850 MXN / mes",
    description: "Sitio completo (hasta 6 secciones) con citas/reservas en línea o catálogo digital, galería visual, SEO local y gestión mensual activa."
  },
  "Vértice Escala": {
    initialPrice: "Desde $9,500 MXN",
    monthlyPrice: "$1,300 MXN / mes",
    description: "Tienda en línea o catálogo avanzado con pasarela de pagos, integración con redes sociales, analítica de visitas y automatización de prospectos."
  }
};
```

**Mensaje que se envía por WhatsApp / se copia** (misma función para ambos):

```
Hola, equipo de Vértice — Digital Solutions.
Me gustaría solicitar un diagnóstico gratuito para mi negocio:

• Negocio: {negocio o "Mi negocio"}
• Giro: {giro}
• Ciudad: {ciudad o "Orizaba / Córdoba, Veracruz"}
• Paquete de interés: {paquete}
• Inversión estimada: {initialPrice} (pago único) + {monthlyPrice}
{si oferta: • Quiero aplicar a la oferta de lanzamiento (30% de descuento en el pago inicial)}

Objetivos principales:
• {objetivo 1}
• {objetivo 2}
(si no hay objetivos: • Presencia digital profesional a la medida)
```

**Comportamiento de `main.js` para esta página:**
- Actualiza la vista previa y el `href` de WhatsApp en cada evento `input`/`change`.
- **Lee parámetros de la URL al cargar** para preseleccionar: `?paquete=esencial|negocio-activo|escala`, `?giro=clinicas|barberias|restaurantes|despachos-comercios`, `?oferta=1`.
- **Copiar:** usa `navigator.clipboard.writeText()`; si no existe o falla, cae a `textarea` + `document.execCommand("copy")`. **Muestra el mensaje de éxito solo si realmente se copió**; si falla, muestra "No se pudo copiar. Selecciona y copia el texto manualmente."
- Cada vez que cambia la vista previa, anúncialo con `aria-live="polite"` en el panel.

---

### 7.6 Aviso de privacidad — `/privacidad`

**Title:** `Aviso de privacidad | Vértice Digital Solutions` · `<meta name="robots" content="index,follow">`

Texto breve, claro. **[BORRADOR — debe revisarlo un abogado antes de publicar]**:
1. **Responsable:** `[PENDIENTE: nombre completo o razón social del responsable; sugerido: Axel Gabriel Aguilar Martínez / Osvaldo Uriel Valdivia Jiménez]`. Contacto: contacto@verticedigital.mx.
2. **Datos que tratamos:** los que tú nos compartas voluntariamente por WhatsApp o correo (nombre, nombre del negocio, giro, ciudad y datos de contacto). **Este sitio no guarda en servidores propios** lo que escribes en el cotizador: se arma el mensaje en tu navegador y tú decides si lo envías.
3. **Finalidad:** responder tu solicitud, enviarte la cotización y dar seguimiento al servicio.
4. **Transferencia:** no vendemos ni compartimos tus datos con terceros, salvo obligación legal. WhatsApp (Meta) y Netlify (hosting) tratan datos técnicos según sus propias políticas.
5. **Derechos ARCO:** acceso, rectificación, cancelación y oposición, escribiendo a contacto@verticedigital.mx.
6. **Cookies/analítica:** `[PENDIENTE: indicar si se usará analítica; por ahora el sitio no usa cookies de seguimiento]`.
7. **Cambios al aviso** y fecha de última actualización: `[PENDIENTE: fecha de publicación]`.

---

### 7.7 Página 404 — `/404.html`
Mensaje: "Esta página no existe" + botón "Volver al inicio" → `/` + botón "Escribir por WhatsApp". Mismo encabezado y pie.

---

## 8. SEO, redes y datos estructurados

**En cada página incluye en `<head>`:**
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>…</title>
<meta name="description" content="…">
<link rel="canonical" href="https://verticedigitalsolutions.com/RUTA">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_MX">
<meta property="og:site_name" content="Vértice — Digital Solutions">
<meta property="og:title" content="…">
<meta property="og:description" content="…">
<meta property="og:url" content="https://verticedigitalsolutions.com/RUTA">
<meta property="og:image" content="https://verticedigitalsolutions.com/assets/img/og-cover.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#009992">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/assets/css/output.css">
<script src="/assets/js/main.js" defer></script>
```

**Datos estructurados** (solo en `/`), con `ProfessionalService`:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Vértice — Digital Solutions",
  "url": "https://verticedigitalsolutions.com",
  "description": "Creamos, gestionamos y hacemos crecer la presencia digital de negocios locales.",
  "email": "contacto@verticedigital.mx",
  "areaServed": [
    {"@type": "City", "name": "Orizaba"},
    {"@type": "City", "name": "Córdoba"},
    {"@type": "Country", "name": "México"}
  ]
}
</script>
```
> No agregues `telephone`, `address` ni calificaciones hasta tener datos reales.

**`robots.txt`:**
```
User-agent: *
Allow: /
Sitemap: https://verticedigitalsolutions.com/sitemap.xml
```

**`sitemap.xml`:** incluye `/`, `/giros`, `/paquetes`, `/nosotros`, `/diagnostico`, `/privacidad`.

**Encabezados:** una sola `<h1>` por página; `<h2>`/`<h3>` en orden. Un `<main>` por página, con `<header>`, `<nav>` y `<footer>` semánticos.

---

## 9. Accesibilidad y rendimiento

- Contraste según 5.1. Foco visible (`focus-visible:ring-2 ring-vertice-teal ring-offset-2`) en enlaces y botones.
- Enlace "Ir al contenido principal" oculto hasta recibir foco, al inicio de cada página.
- Todas las imágenes con `alt` descriptivo (o `alt=""` si son decorativas); `width` y `height` definidos; `loading="lazy"` salvo la primera pantalla.
- Fotos en **WebP**, máximo ~120 KB cada una.
- Meta de Lighthouse en celular: **≥ 90** en Rendimiento, Accesibilidad, Buenas prácticas y SEO.
- Sin `alert()`. Los avisos usan elementos en página con `aria-live`.
- Respeta `prefers-reduced-motion`.

---

## 10. Cosas que NO debe tener el sitio

- ❌ Testimonios, reseñas, logos de clientes, fotos de "stock" presentadas como trabajos propios o cifras inventadas.
- ❌ "Dominio a tu nombre" / "dominio propio" como beneficio incluido.
- ❌ Rangos de precio ("$5,500 – $7,900"): usa "desde".
- ❌ Interruptor "Con Vértice / Sin sitio web" en el hero (el problema ya se muestra de frente).
- ❌ Vista previa duplicada en cada giro.
- ❌ Cinco repeticiones de "4 actualizaciones al mes": se explica **una vez** en `/paquetes` y se menciona de forma breve en el inicio.
- ❌ Lenguaje técnico en el inicio (hosting, SSL, arquitectura): solo en `/paquetes`.
- ❌ "Nuestro equipo de especialistas", "agencia con años de experiencia" y afirmaciones no verificables.
- ❌ Recordatorios automáticos de citas (no están incluidos en ningún paquete).
- ❌ CDN de Tailwind, jQuery, Bootstrap o cualquier librería pesada.

---

## 11. Lista de verificación antes de publicar

- [ ] `WHATSAPP_NUMBER` real en `main.js` (ya no es `52XXXXXXXXXX`).
- [ ] Encabezado, menú móvil, pie y botón flotante **idénticos** en las 6 páginas + 404.
- [ ] Logos entregados y colocados en los espacios `[LOGO]`; favicon y `og-cover.jpg` listos.
- [ ] Fotos de Axel y Osvaldo reales (o recuadros provisionales aún visibles de forma correcta).
- [ ] Todos los `PENDIENTE` y `[CONFIRMAR]` resueltos o conscientemente aceptados.
- [ ] Aviso de privacidad revisado por un abogado y con responsable y fecha.
- [ ] Probado en celular real (Android y iPhone) y en 375 px, 768 px y 1280 px.
- [ ] Menú móvil abre y cierra; pestañas de `/giros` funcionan con enlaces directos (`/giros#barberias`).
- [ ] Cotizador: vista previa, enlace de WhatsApp y botón copiar funcionan; parámetros `?paquete=`, `?giro=`, `?oferta=1` funcionan.
- [ ] Ningún texto dice "dominio a tu nombre"; todos los precios dicen "desde".
- [ ] Un `<h1>` por página, títulos y descripciones únicos, `sitemap.xml` y `robots.txt` correctos.
- [ ] Lighthouse ≥ 90 en celular.
- [ ] El correo `contacto@verticedigital.mx` recibe mensajes.

---

## 12. Despliegue (dominio solo en Hostinger + sitio en Netlify)

1. **Instalar y compilar:** `npm install` y luego `npm run build` (genera `assets/css/output.css`). Sube `output.css` ya compilado al repositorio.
2. **GitHub:** crea un repositorio y sube el proyecto.
3. **Netlify:** *Add new site → Import from Git* → elige el repositorio. Build command `npm run build`, publish directory `.` (el `netlify.toml` ya lo define).
4. **Dominio en Netlify:** *Domain management → Add a domain* → `verticedigitalsolutions.com`. Netlify mostrará los registros DNS que debes crear (**usa los valores que Netlify indique en ese momento**).
5. **DNS en Hostinger:** *Dominios → verticedigitalsolutions.com → DNS / Servidores de nombres.*
   - **Mantén los nameservers de Hostinger** y agrega los registros: un `A` para `@` apuntando a la IP de balanceo de Netlify, y un `CNAME` para `www` apuntando a `TU-SITIO.netlify.app`.
   - **No cambies los nameservers a los de Netlify** si usas correo con Hostinger, porque podrías perder los registros `MX` y dejar de recibir correos en `contacto@verticedigital.mx`. **No borres** los registros `MX`, `SPF` ni `DKIM` existentes.
6. **HTTPS:** en Netlify, *Domain management → HTTPS → Verify DNS / Provision certificate*. Activa "Force HTTPS".
7. **Redirección `www` → sin `www`:** ya está en `netlify.toml`.
8. **Verificación final:** abre `https://verticedigitalsolutions.com`, `/giros#barberias`, `/paquetes`, `/diagnostico?paquete=esencial`, y prueba el botón de WhatsApp.
9. **Después:** envía el sitio a Google Search Console (propiedad de dominio) y sube `sitemap.xml`. Crea la ficha de **Google Business Profile** de Vértice para aparecer en búsquedas locales de Orizaba y Córdoba.

**Para actualizar el sitio:** edita, `npm run build`, haz *commit* y *push*; Netlify publica solo.

---

## 13. Resumen de pendientes del dueño

| # | Pendiente | Dónde impacta |
|---|---|---|
| 1 | Número de WhatsApp real (`52` + 10 dígitos) | Todo el sitio (`main.js`) |
| 2 | Archivos del logo (ícono SVG, versión completa, favicon, imagen OG) | Encabezado, pie, favicon, redes |
| 3 | Fotos de Axel y Osvaldo | `/nosotros` e inicio |
| 4 | Definir qué cuenta como "una actualización" | FAQ de `/paquetes` |
| 5 | Política de reactivación tras cancelar | FAQ de `/paquetes` |
| 6 | Métodos de pago | FAQ de `/paquetes` |
| 7 | Confirmar que el descuento del 30 % aplica solo al pago inicial | Oferta de lanzamiento |
| 8 | Confirmar compromisos (respuesta < 24 h, atención en persona) | `/nosotros` |
| 9 | Responsable legal y revisión del aviso de privacidad | `/privacidad` |
| 10 | Confirmar que el correo `contacto@verticedigital.mx` está activo | Contacto, DNS |
| 11 | Demos de cada giro (opcional, para mostrar en `/giros`) | `/giros` |
| 12 | Primeros testimonios y trabajos (cuando existan) | Nueva página `/trabajos` |
