import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://verticedigitalsolutions.com",
  // URLs sin barra final (/paquetes), generadas como paquetes/index.html
  trailingSlash: "never",
  build: { format: "directory" },
  // Astro 7 usa reglas JSX por defecto y puede pegar textos en línea; mantenemos el comportamiento HTML
  compressHTML: true,
  // Genera sitemap-index.xml + sitemap-0.xml con todas las páginas (sin la 404)
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  vite: {
    plugins: [tailwindcss()],
    // Conserva prefijos de navegador (p. ej. -webkit-backdrop-filter) en el CSS de producción
    build: { cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"] },
  },
});
