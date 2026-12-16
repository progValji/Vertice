# Vértice — Digital Solutions · verticedigitalsolutions.com

Sitio estático hecho con [Astro](https://astro.build) + Tailwind CSS v4 + JavaScript vanilla, desplegado en Netlify.
La especificación completa está en `guia-para-creacion.md`; las reglas para agentes de IA, en `AGENTS.md`.

## Desarrollo

```bash
npm install
npm run dev       # servidor local con recarga en vivo: http://localhost:4321
npm run build     # genera el sitio final en dist/ (córrelo antes de cada push)
npm run preview   # sirve dist/ para revisarlo tal como quedará publicado
```

> Tailwind v4 no usa `tailwind.config.js`: colores, escala tipográfica y sombras están en el bloque `@theme` de `src/styles/global.css`. La fuente (Archivo variable) se sirve desde el sitio: archivo en `src/assets/fonts/` y configuración `fonts` en `astro.config.mjs`. El sistema de diseño está en la guía, secciones 5 y 6. El CSS final lo genera Astro en `dist/_astro/` (no se sube al repo).

## Estructura

```
src/
  pages/        una página por archivo (index, giros, paquetes, nosotros, diagnostico, privacidad, 404)
  layouts/      BaseLayout.astro: <head> con SEO/Open Graph, encabezado, pie y botón de WhatsApp
  components/   Header, Footer, BannerOferta, WhatsAppFlotante, tarjetas (paquete, giro), PanelGiro, Icon…
  data/         site.ts (dominio, WhatsApp, redes, menú, cupos), paquetes.ts, giros.ts, faqs.ts, iconos.ts, ui.ts
  scripts/      menu.js (todas), giros-tabs.js (/giros), cotizador.js (/diagnostico)
  assets/img/   fotos que Astro optimiza (WebP + srcset)
  assets/fonts/ Archivo variable (licencia OFL)
  styles/       global.css (Tailwind v4)
public/         logos, favicons, og-cover.jpg y robots.txt (se copian tal cual; el sitemap se genera solo)
```

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Número de WhatsApp | `WHATSAPP_NUMBER` en `src/data/site.ts` (único lugar) |
| Cupos de la oferta (3 de 3) | `CUPOS_OFERTA` en `src/data/site.ts`; si llega a 0 se muestra "Cupos agotados" y se oculta el botón. Requiere volver a publicar |
| Precios, beneficios y descripción de los paquetes | `src/data/paquetes.ts` (se reflejan en inicio, `/paquetes`, `/giros` y el cotizador). Revisa también el `description` de `src/pages/paquetes.astro` |
| Giros (pestañas, tarjetas, paquete sugerido) | `src/data/giros.ts` |
| Preguntas frecuentes | `src/data/faqs.ts` |
| Menú, pie, botón flotante, banner de oferta | Un solo componente cada uno en `src/components/` |
| Title, description y Open Graph de una página | Props de `<BaseLayout>` al inicio de cada archivo en `src/pages/` |

## Pendientes antes de publicar

Busca `PENDIENTE` y `[BORRADOR]` en el código. Resumen:

1. Fotos de Axel y Osvaldo en `/nosotros` (800×800, WebP, ≤ 120 KB).
2. Aviso de privacidad: nombre completo del responsable y revisión legal.
3. Demos de cada giro en `/giros` (opcional).

Lista completa de verificación: sección 11 de la guía.

## Despliegue

GitHub → Netlify. No hay `netlify.toml`: la configuración vive en el panel de Netlify (*Site configuration → Build & deploy*):

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Variable de entorno:** `NODE_VERSION` = `24` (Astro 7 requiere Node ≥ 22.23.4)

Al agregar el dominio en *Domain management*, define `verticedigitalsolutions.com` como dominio principal; Netlify redirige `www` automáticamente.
El dominio se queda en Hostinger: agrega un `A` para `@` y un `CNAME` para `www` con los valores que indique Netlify. **No cambies los nameservers ni borres los registros MX/SPF/DKIM** (romperías el correo). Detalle en la sección 12 de la guía.
