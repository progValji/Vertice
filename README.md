# Vértice — Digital Solutions · verticedigital.mx

Sitio estático (HTML + Tailwind CSS v4 + JavaScript vanilla) desplegado en Netlify.
La especificación completa está en `guia-para-creacion.md`; las reglas para agentes de IA, en `AGENTS.md`.

## Desarrollo

```bash
npm install
npm run dev     # recompila assets/css/output.css al guardar
npm run build   # versión minificada; córrelo antes de cada commit
```

Para ver el sitio en local, sirve la carpeta raíz (los enlaces son absolutos, `/paquetes`, así que no funciona abriendo el HTML con doble clic):

```bash
npx serve .            # o: python -m http.server 8000
```

> Tailwind v4 no usa `tailwind.config.js`: colores, fuentes y sombras están en el bloque `@theme` de `assets/css/input.css`.

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Número de WhatsApp | `WHATSAPP_NUMBER` en `assets/js/main.js` (único lugar) |
| Cupos de la oferta (3 de 3) | `CUPOS_OFERTA` en `assets/js/main.js`; si llega a 0 se muestra "Cupos agotados" y se oculta el botón |
| Precios del cotizador | `PACKAGE_DETAILS` en `assets/js/main.js` (y los textos de `/paquetes`, inicio y `/giros`) |
| Encabezado, menú, pie, botón flotante | Están copiados en las 7 páginas HTML: **edita todas** |

## Pendientes antes de publicar

Busca `PENDIENTE`, `[CONFIRMAR]` y `[BORRADOR]` en el código. Resumen:

1. Número de WhatsApp real (`52` + 10 dígitos).
2. `og-cover.png` (1200×630) en `assets/img/` para compartir en redes (logos y favicon ya están listos).
3. Fotos de Axel y Osvaldo (800×800, WebP, ≤ 120 KB).
4. FAQ de `/paquetes`: qué cuenta como actualización, reactivación y métodos de pago.
5. Compromisos de `/nosotros` marcados `[CONFIRMAR]`.
6. Aviso de privacidad: responsable, fecha y revisión legal.
7. Confirmar que `contacto@verticedigital.mx` recibe correos.

Lista completa de verificación: sección 11 de la guía.

## Despliegue

GitHub → Netlify. No hay `netlify.toml`: la configuración vive en el panel de Netlify (*Site configuration → Build & deploy*):

- **Build command:** `npm run build`
- **Publish directory:** `.`

Al agregar el dominio en *Domain management*, define `verticedigital.mx` como dominio principal; Netlify redirige `www` automáticamente.
El dominio se queda en Hostinger: agrega un `A` para `@` y un `CNAME` para `www` con los valores que indique Netlify. **No cambies los nameservers ni borres los registros MX/SPF/DKIM** (romperías el correo). Detalle en la sección 12 de la guía.
