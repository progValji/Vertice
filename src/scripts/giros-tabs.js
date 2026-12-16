/* Pestañas de /giros (controladas por el hash). Lo carga src/pages/giros.astro. */

// Clases completas (Tailwind las detecta como texto plano; no armarlas por partes).
// Deben coincidir con TAB_ACTIVA / TAB_INACTIVA de src/pages/giros.astro.
const TAB_ACTIVE = ["border-vertice-petrol", "bg-vertice-petrol", "text-white"];
const TAB_INACTIVE = ["border-slate-200", "bg-white", "text-slate-700", "hover:border-vertice-teal"];

function initGirosTabs() {
  const tablist = document.querySelector("[data-tablist]");
  if (!tablist) return;
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const ids = tabs.map((t) => t.dataset.tab);
  // Pestaña por defecto: la que viene seleccionada en el HTML (GIRO_POR_DEFECTO de src/data/giros.ts)
  const DEFAULT = (tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0]).dataset.tab;

  const activate = (id, { focus = false, updateHash = false } = {}) => {
    if (!ids.includes(id)) id = DEFAULT;
    tabs.forEach((tab) => {
      const selected = tab.dataset.tab === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.remove(...(selected ? TAB_INACTIVE : TAB_ACTIVE));
      tab.classList.add(...(selected ? TAB_ACTIVE : TAB_INACTIVE));
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
      if (selected && updateHash) {
        // Solo desliza la fila de pestañas (celular); nunca mueve la página verticalmente
        tablist.scrollTo({ left: tab.offsetLeft - tablist.offsetLeft - 20, behavior: "smooth" });
        if (focus) tab.focus();
      }
    });
    if (updateHash) history.replaceState(null, "", `#${id}`);
  };

  const fromHash = () => activate(decodeURIComponent(location.hash.slice(1)));

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activate(tab.dataset.tab, { updateHash: true }));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      activate(tabs[next].dataset.tab, { focus: true, updateHash: true });
    });
  });

  window.addEventListener("hashchange", fromHash);
  fromHash();
}

initGirosTabs();
