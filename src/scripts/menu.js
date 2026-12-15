/* Comportamiento común a todas las páginas: año del pie y menú móvil. Lo carga BaseLayout. */

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

/* ---------- Menú móvil ---------- */
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  const iconOpen = toggle.querySelector('[data-menu-icon="open"]');
  const iconClose = toggle.querySelector('[data-menu-icon="close"]');

  const setOpen = (open) => {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (iconOpen) iconOpen.hidden = open;
    if (iconClose) iconClose.hidden = !open;
  };

  toggle.addEventListener("click", () => setOpen(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 64rem)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}

initMobileMenu();
