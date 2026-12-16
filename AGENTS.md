# AGENTS.md — Vértice Digital Solutions

## Estado del repo
- Sitio estático hecho con **Astro** (salida 100 % estática en `dist/`). Páginas en `src/pages/` (`index`, `giros`, `paquetes`, `nosotros`, `diagnostico`, `privacidad`, `404`), plantilla en `src/layouts/BaseLayout.astro`, componentes en `src/components/`, datos en `src/data/`, JS en `src/scripts/`, CSS en `src/styles/global.css`. Logos, favicons, `og-cover.jpg` y `robots.txt` en `public/` (se sirven tal cual: `public/assets/img/x.svg` → `/assets/img/x.svg`). Las fotos de contenido van en `src/assets/img/` y se usan con `<Image>` de `astro:assets` (genera WebP + `srcset`). El sitemap lo genera `@astrojs/sitemap` (`/sitemap-index.xml`, sin la 404).
- `guia-para-creacion.md` es la fuente única de verdad (diseño, textos exactos, JS, SEO, despliegue). Sus textos entre comillas son finales; lo marcado **[BORRADOR]** se puede afinar.
- El contenido repetible sale de `src/data/` y se dibuja con `.map()`: no copies tarjetas a mano. Si cambias un precio, un giro o una pregunta frecuente, edita el archivo de datos, no el HTML.
- El `<head>` (title, description, canonical, Open Graph, Twitter, favicons) lo arma `BaseLayout` a partir de las props `title`, `description`, `path` (sin barra final; se omite en la 404 junto con `noindex`) y `jsonLd` opcional. Encabezado (`Header`), pie (`Footer`), botón flotante (`WhatsAppFlotante`) y banner de oferta (`BannerOferta`) son componentes: se editan **una sola vez**. El enlace activo del menú (`aria-current`) se calcula solo.
- Todo el contenido va en español de México (`<html lang="es-MX">`), tuteando al cliente, con acentos y ¿ ¡.

## Stack (decisión: Tailwind v4, no v3)
- La guía (sección 2) está escrita para Tailwind v3. **Se usa v4**: sin `tailwind.config.js`, sin `content`, sin CDN.
- Dependencias: `astro` (^7), `tailwindcss` y `@tailwindcss/vite` (^4.3; plugin de Vite en `astro.config.mjs`, no la integración vieja `@astrojs/tailwind`). `src/styles/global.css` (lo importa `BaseLayout`) empieza con `@import "tailwindcss";` (no `@tailwind base/components/utilities`) y define el tema en un bloque `@theme` con variables CSS.
- Colores/sombras en kebab-case: `--color-vertice-teal-dark` → `bg-vertice-teal-dark`; `--shadow-teal-glow` → `shadow-teal-glow`. **No** uses los nombres camelCase de la guía (`vertice-tealDark`, `shadow-tealGlow`): no existen en v4.
- Al escribir clases, verifica los nombres v4 (p. ej. `bg-gradient-to-br` → `bg-linear-to-br`; `ring` por defecto es 1 px).
- Tailwind escanea archivos como texto plano: en `src/scripts/*.js` y en los `.astro` las clases deben escribirse completas, nunca armadas por partes (usa constantes con la clase entera, como en `Header.astro`).
- JavaScript vanilla únicamente (sin jQuery, Bootstrap ni frameworks; sin islas de React/Vue). Astro genera una página real por ruta (`dist/paquetes/index.html`, etc.) con `trailingSlash: "never"` y `build.format: "directory"`.
- El CSS **no se sube al repo**: Netlify corre `npm run build` y Astro genera `dist/_astro/*.css` con hash. `dist/` y `.astro/` están en `.gitignore`. El dominio solo se apunta por DNS desde Hostinger.
- `astro.config.mjs` fija `compressHTML: true` (Astro 7 usa reglas JSX por defecto y pegaría textos en línea) y `vite.build.cssTarget` (para no perder prefijos como `-webkit-backdrop-filter`). No los quites.
- **No hay `netlify.toml` a propósito** (decisión del dueño): build command (`npm run build`), publish dir (`dist`), `NODE_VERSION` (24) y dominio se configuran en el panel de Netlify. No lo recrees ni agregues `_headers`/`_redirects` sin preguntar. Esto difiere de la guía (secciones 2.1, 2.5 y 12).

## Diseño (rediseño dic 2026; detalle en la guía, secciones 5 y 6)
- Lenguaje **contorno / sólido** tomado del logo: contorno teal = opcional/secundario; contorno punteado gris = provisional/"antes"; sólido petróleo o teal oscuro = recomendado/hecho/"después". Úsalo solo cuando signifique algo.
- Tipografía única **Archivo** variable (peso + ancho), local en `src/assets/fonts/` y cargada con `<Font cssVariable="--font-archivo" preload />` (config `fonts` en `astro.config.mjs`). Títulos con `font-wide` (expandida, 800). No agregues Google Fonts ni otra familia.
- Escala tipográfica en `@theme`: `text-lead`, `text-title`, `text-display-3/2/1`. Usa las constantes `H1_INTERIOR`, `H2`, `LEAD`, `CONTENEDOR` y los botones `BTN_*` de `src/data/ui.ts` en vez de repetir clases.
- Prohibido: eyebrows o etiquetas en mayúsculas espaciadas, resaltar una palabra del título en otro color, "→" al final de botones, unir textos con "•", "★", degradados decorativos, fondo de puntos, sombras en tarjetas y animaciones al cargar la página.
- Esquinas: botones/campos `rounded-md`, paneles `rounded-xl`, solo las búsquedas `rounded-full`.
- Texto chico de acento en `text-vertice-teal-dark` sobre **blanco** (no sobre fondo teal translúcido: no da 4.5:1). Teal `#009992` solo para trazos. Sobre petróleo: blanco, `slate-200/300` o `emerald-200`. Nada de `slate-400/500` para texto sobre blanco.
- Antes de cerrar cambios visuales, revisa capturas a 375 px y escritorio y corre Lighthouse (accesibilidad 100).

## Reglas que se rompen fácil
- Dominio final: `https://verticedigitalsolutions.com` (sin `www`, sin barra final salvo en `/`). Vive en `SITE_URL` (`src/data/site.ts`) y en `site` de `astro.config.mjs`; además aparece en `public/robots.txt`. El correo **sigue siendo** `contacto@verticedigital.mx`: no lo cambies. La imagen para compartir es `public/assets/img/og-cover.jpg` (1200×630).
- Enlaces internos sin `.html` y con barra inicial (`/paquetes`, `/giros#barberias`).
- El número de WhatsApp vive en **una sola constante** `WHATSAPP_NUMBER` en `src/data/site.ts`. Los enlaces se escriben al construir con el componente `<WaLink text="…">` (o `waUrl(texto)`), nunca con un `href` a mano. Sin `text`, usa `WA_DEFAULT_TEXT`. El ícono es `<IconWhatsApp class="…" />`.
- No inventes testimonios, clientes, cifras, teléfonos, logos ni fotos. Lo `PENDIENTE` / `[CONFIRMAR]` se deja como placeholder visible.
- Logos en `public/assets/img/logos/`: sufijo `-claro` = para fondo claro (texto oscuro, va en el encabezado); `-oscuro` = para fondo oscuro (texto blanco, va en el pie). El imagotipo ya incluye "VÉRTICE / DIGITAL SOLUTIONS" en trazos, por eso ya no se carga Montserrat (difiere de la guía, sección 5.2/5.6).
- Precios siempre con "desde", nunca rangos. Nunca "dominio a tu nombre" / "dominio propio" como beneficio incluido (el dominio lo registra Vértice y se transfiere por pago único cotizable).
- Prohibido "nuestro equipo de expertos/especialistas": son dos personas (Axel Aguilar y Osvaldo Valdivia).
- Sin recordatorios automáticos de citas (ningún paquete los incluye). El interruptor "Con/Sin sitio web" del hero y la vista previa duplicada por giro están descartados (guía, sección 10).
- Mobile-first (375 px), objetivos táctiles ≥ 44 px, una sola `<h1>` por página, `title`/description/Open Graph únicos por página, contraste según sección 5.1 (texto chico en `teal-dark`, no en `teal`).
- Sin `alert()`; avisos en página con `aria-live`. Respetar `prefers-reduced-motion`.

## Comportamiento del JS que no es obvio
- Scripts por página: `menu.js` (año del pie y menú móvil; lo carga `BaseLayout`), `giros-tabs.js` (solo `/giros`) y `cotizador.js` (solo `/diagnostico`). Se cargan con `<script>import "../scripts/x.js";</script>` y Astro los empaqueta.
- No importes `src/data/paquetes.ts` ni `giros.ts` desde los scripts (meterías todos los textos al JS): el cotizador lee precios y descripciones de atributos `data-*` de las opciones del selector, generados desde esos datos.
- `/giros`: pestañas controladas por `location.hash` (por defecto `GIRO_POR_DEFECTO` = `#clinicas`, la que viene seleccionada en el HTML), `history.replaceState` al cambiar, escucha `hashchange`.
- `/diagnostico`: lee `?paquete=<slug>` (slugs de `PAQUETES`), `?giro=<id>` (ids de `GIROS`) y `?oferta=1` para preseleccionar; el mismo generador de mensaje alimenta WhatsApp y "Copiar"; el éxito de copiar solo se muestra si realmente se copió (fallback a `textarea` + `execCommand`).

## Datos que se editan en un solo lugar
- `src/data/site.ts`: `SITE_URL`, `EMAIL`, `WHATSAPP_NUMBER`, `WA_DEFAULT_TEXT`, `SOCIAL`, `NAV` (menú y pie), `CUPOS_OFERTA`/`CUPOS_TOTAL` (en 0 el banner muestra "Cupos agotados" y oculta el botón; se resuelve al construir, hay que volver a publicar).
- `src/data/paquetes.ts`: nombres, precios ("desde"), beneficios y descripción del cotizador de los 3 paquetes. Lo usan inicio, `/paquetes`, `/giros` y `/diagnostico`. (El `description` meta de `/paquetes` menciona precios a mano: actualízalo también.)
- `src/data/giros.ts`: pestañas de `/giros`, tarjetas del inicio, paquete sugerido, texto de WhatsApp y opción del cotizador por giro.
- `src/data/faqs.ts`: preguntas frecuentes de `/paquetes` (la respuesta admite HTML).
- `src/data/iconos.ts`: íconos de línea para `<Icon name="…" />`. `src/data/ui.ts`: botones `BTN_PRIMARIO`, `BTN_SECUNDARIO`, `BTN_CLARO`, `BTN_WHATSAPP` y clases de texto/contenedor `H1_INTERIOR`, `H2`, `LEAD`, `CONTENEDOR`.
- Clases que el JS agrega/quita (`TAB_ACTIVE`/`TAB_INACTIVE` en `giros-tabs.js` ↔ `TAB_ACTIVA`/`TAB_INACTIVA` en `giros.astro`; `COPY_OK_CLASS`/`COPY_ERR_CLASS` y las chips de objetivos en `cotizador.js`, pensadas para la hoja blanca de la propuesta) deben coincidir con el diseño.

## Comandos
- `npm install` · `npm run dev` (servidor de Astro con recarga en vivo, `http://localhost:4321`) · `npm run build` (genera `dist/`; córrelo antes de cada push para detectar errores) · `npm run preview` (sirve `dist/`).
- En este equipo Node solo existe en Windows: desde WSL usa `cmd.exe /c "npm run build"` y `node.exe` (el `npm` de WSL apunta al de Windows y falla sin `node`).
- Para probar el resultado final, `npm run preview` o sirve `dist/` (`python3 -m http.server` dentro de `dist`); los enlaces absolutos (`/paquetes`) no funcionan abriendo el HTML con doble clic.
- Astro 7 usa un compilador estricto: toda etiqueta no vacía debe cerrarse y no se corrige HTML mal anidado (p. ej. `<div>` dentro de `<p>`). Las llaves `{ }` en el contenido son expresiones: para mostrarlas literal usa `{"{"}`.
- Edge headless (`EdgeCore/.../msedge.exe`) impone un ancho mínimo de ventana: para capturas a 375 px usa un `iframe` de 375 px o `Emulation.setDeviceMetricsOverride` por CDP; `--window-size=375,…` da un falso desbordamiento horizontal.
- Antes de publicar, recorre la lista de la sección 11 de la guía (incluye Lighthouse ≥ 90 en móvil).
