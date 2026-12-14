# AGENTS.md — Vértice Digital Solutions

## Estado del repo
- Sitio estático ya construido: 6 páginas (`index.html`, `giros/`, `paquetes/`, `nosotros/`, `diagnostico/`, `privacidad/` con su `index.html`) + `404.html`, `assets/js/main.js` y `assets/css/input.css` → `output.css`. No es repo git todavía.
- `guia-para-creacion.md` es la fuente única de verdad (diseño, textos exactos, JS, SEO, despliegue). Sus textos entre comillas son finales; lo marcado **[BORRADOR]** se puede afinar.
- No hay generador ni plantillas: el encabezado, el pie, el botón flotante y el banner de oferta están **copiados** en cada HTML.
- Todo el contenido va en español de México (`<html lang="es-MX">`), tuteando al cliente, con acentos y ¿ ¡.

## Stack (decisión: Tailwind v4, no v3)
- La guía (sección 2) está escrita para Tailwind v3. **Se usa v4**: sin `tailwind.config.js`, sin `content`, sin CDN.
- Dependencias: `tailwindcss` y `@tailwindcss/cli` (^4.3). `input.css` empieza con `@import "tailwindcss";` (no `@tailwind base/components/utilities`) y define el tema en un bloque `@theme` con variables CSS.
- Colores/sombras en kebab-case: `--color-vertice-teal-dark` → `bg-vertice-teal-dark`; `--shadow-teal-glow` → `shadow-teal-glow`. **No** uses los nombres camelCase de la guía (`vertice-tealDark`, `shadow-tealGlow`): no existen en v4.
- Al escribir clases, verifica los nombres v4 (p. ej. `bg-gradient-to-br` → `bg-linear-to-br`; `ring` por defecto es 1 px).
- Tailwind escanea archivos como texto plano: en `main.js` las clases deben escribirse completas, nunca armadas por partes.
- JavaScript vanilla únicamente (sin jQuery, Bootstrap ni frameworks). HTML estático, una página real por archivo (`paquetes/index.html`, etc.).
- `assets/css/output.css` se compila con `npm run build` y **se sube al repo** (no lo pongas en `.gitignore`). Se despliega en Netlify; el dominio solo se apunta por DNS desde Hostinger.
- **No hay `netlify.toml` a propósito** (decisión del dueño): build command, publish dir y dominio se configuran en el panel de Netlify. No lo recrees ni agregues `_headers`/`_redirects` sin preguntar. Esto difiere de la guía (secciones 2.1, 2.5 y 12).

## Reglas que se rompen fácil
- Dominio final: `https://verticedigitalsolutions.com` (sin `www`, sin barra final salvo en `/`). Se usa en `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml` y `robots.txt`. El correo **sigue siendo** `contacto@verticedigital.mx`: no lo cambies. La imagen para compartir es `assets/img/og-cover.jpg` (1200×630).
- Encabezado, menú móvil, pie y botón flotante de WhatsApp deben ser **idénticos** en las 6 páginas + `404.html`; al editar uno, edita todos y verifica con `grep`.
- Enlaces internos sin `.html` y con barra inicial (`/paquetes`, `/giros#barberias`).
- El número de WhatsApp vive en **una sola constante** `WHATSAPP_NUMBER` en `assets/js/main.js` (placeholder `52XXXXXXXXXX`). Los enlaces usan `data-wa` / `data-wa-text`, nunca un `href` fijo. No publicar con el placeholder.
- No inventes testimonios, clientes, cifras, teléfonos, logos ni fotos. Lo `PENDIENTE` / `[CONFIRMAR]` se deja como placeholder visible.
- Logos en `assets/img/logos/`: sufijo `-claro` = para fondo claro (texto oscuro, va en el encabezado); `-oscuro` = para fondo oscuro (texto blanco, va en el pie). El imagotipo ya incluye "VÉRTICE / DIGITAL SOLUTIONS" en trazos, por eso ya no se carga Montserrat (difiere de la guía, sección 5.2/5.6).
- Precios siempre con "desde", nunca rangos. Nunca "dominio a tu nombre" / "dominio propio" como beneficio incluido (el dominio lo registra Vértice y se transfiere por pago único cotizable).
- Prohibido "nuestro equipo de expertos/especialistas": son dos personas (Axel Aguilar y Osvaldo Valdivia).
- Sin recordatorios automáticos de citas (ningún paquete los incluye). El interruptor "Con/Sin sitio web" del hero y la vista previa duplicada por giro están descartados (guía, sección 10).
- Mobile-first (375 px), objetivos táctiles ≥ 44 px, una sola `<h1>` por página, `title`/description/Open Graph únicos por página, contraste según sección 5.1 (texto chico en `teal-dark`, no en `teal`).
- Sin `alert()`; avisos en página con `aria-live`. Respetar `prefers-reduced-motion`.

## Comportamiento de `main.js` que no es obvio
- `/giros`: pestañas controladas por `location.hash` (`#clinicas` por defecto), `history.replaceState` al cambiar, escucha `hashchange`.
- `/diagnostico`: lee `?paquete=`, `?giro=`, `?oferta=1` para preseleccionar; el mismo generador de mensaje alimenta WhatsApp y "Copiar"; el éxito de copiar solo se muestra si realmente se copió (fallback a `textarea` + `execCommand`).

## Datos que se editan en un solo lugar (`assets/js/main.js`)
- `WHATSAPP_NUMBER`, `CUPOS_OFERTA` (en 0 muestra "Cupos agotados" y oculta `[data-oferta-cta]`), `PACKAGE_DETAILS`.
- Clases que el JS agrega/quita (`TAB_ACTIVE`, `TAB_INACTIVE`, `COPY_OK_CLASS`…) deben coincidir con las del HTML de `/giros` y `/diagnostico`.

## Comandos
- `npm install` · `npm run dev` (watch) · `npm run build` (minificado, obligatorio antes de commit/push; `output.css` se sube).
- En este equipo Node solo existe en Windows: desde WSL usa `cmd.exe /c "npm run build"` y `node.exe` (el `npm` de WSL apunta al de Windows y falla sin `node`).
- Para probar localmente sirve la raíz (`python3 -m http.server`); los enlaces absolutos (`/paquetes`) no funcionan abriendo el HTML con doble clic.
- Edge headless (`EdgeCore/.../msedge.exe`) impone un ancho mínimo de ventana: para capturas a 375 px usa un `iframe` de 375 px o `Emulation.setDeviceMetricsOverride` por CDP; `--window-size=375,…` da un falso desbordamiento horizontal.
- Antes de publicar, recorre la lista de la sección 11 de la guía (incluye Lighthouse ≥ 90 en móvil).
