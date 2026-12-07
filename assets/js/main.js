/* Vértice — Digital Solutions · main.js (vanilla, sin dependencias) */

// <!-- PENDIENTE WhatsApp -->
// PENDIENTE: reemplazar por el número real (52 + 10 dígitos, sin signos). NO publicar con el placeholder.
const WHATSAPP_NUMBER = "52XXXXXXXXXX";

// Cupos de la oferta de lanzamiento (de 3). Se actualiza a mano cuando se ocupe uno.
// Si llega a 0, el banner muestra "Cupos agotados" y se oculta el botón.
const CUPOS_OFERTA = 3;
const CUPOS_TOTAL = 3;

const WA_DEFAULT_TEXT = "Hola, quiero información sobre una página web para mi negocio.";

const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Enlaces de WhatsApp (data-wa) ---------- */
function initWhatsAppLinks() {
  document.querySelectorAll("[data-wa]").forEach((a) => {
    const text = a.dataset.waText || WA_DEFAULT_TEXT;
    a.href = waUrl(text);
    a.target = "_blank";
    a.rel = "noopener";
  });
}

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

/* ---------- Cupos de la oferta ---------- */
function initOfertaCupos() {
  document.querySelectorAll("[data-cupos-line]").forEach((line) => {
    if (CUPOS_OFERTA > 0) {
      const strong = line.querySelector("[data-cupos]");
      if (strong) strong.textContent = `${CUPOS_OFERTA} de ${CUPOS_TOTAL}`;
    } else {
      line.innerHTML = '<strong class="text-lg text-white">Cupos agotados</strong>';
    }
  });
  if (CUPOS_OFERTA <= 0) {
    document.querySelectorAll("[data-oferta-cta]").forEach((el) => (el.hidden = true));
  }
}

/* ---------- Pestañas de /giros (controladas por el hash) ---------- */
// Clases completas (Tailwind las detecta como texto plano; no armarlas por partes)
const TAB_ACTIVE = ["bg-vertice-slate", "text-white", "font-bold"];
const TAB_INACTIVE = ["bg-slate-100", "text-slate-700", "hover:bg-slate-200/80"];

function initGirosTabs() {
  const tablist = document.querySelector("[data-tablist]");
  if (!tablist) return;
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const ids = tabs.map((t) => t.dataset.tab);
  const DEFAULT = "clinicas";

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

/* ---------- Cotizador de /diagnostico ---------- */
const PACKAGE_DETAILS = {
  "Vértice Esencial": {
    initialPrice: "Desde $3,500 MXN",
    monthlyPrice: "$550 MXN / mes",
    description:
      "Landing page de alto impacto (hasta 4 secciones), diseño 100% móvil, botón directo a WhatsApp, mapa interactivo y formulario de contacto, con gestión mensual.",
  },
  "Vértice Negocio Activo": {
    initialPrice: "Desde $5,500 MXN",
    monthlyPrice: "$850 MXN / mes",
    description:
      "Sitio completo (hasta 6 secciones) con citas/reservas en línea o catálogo digital, galería visual, SEO local y gestión mensual activa.",
  },
  "Vértice Escala": {
    initialPrice: "Desde $9,500 MXN",
    monthlyPrice: "$1,300 MXN / mes",
    description:
      "Tienda en línea o catálogo avanzado con pasarela de pagos, integración con redes sociales, analítica de visitas y automatización de prospectos.",
  },
};

const PACKAGE_PARAM = {
  esencial: "Vértice Esencial",
  "negocio-activo": "Vértice Negocio Activo",
  escala: "Vértice Escala",
};

const GIRO_PARAM = {
  clinicas: "Consultorio Dental / Clínica Médica",
  barberias: "Barbería / Estética / Spa",
  restaurantes: "Restaurante / Cafetería",
  "despachos-comercios": "Despacho / Servicios Profesionales",
};

const VERACRUZ_CITIES = ["orizaba", "córdoba", "cordoba", "fortín", "fortin"];

const COPY_OK_CLASS = "text-emerald-300";
const COPY_ERR_CLASS = "text-amber-300";

function initQuote() {
  const form = document.getElementById("quote-form");
  if (!form) return;

  const $ = (id) => document.getElementById(id);
  const business = $("input-business");
  const industry = $("input-industry");
  const city = $("input-city");
  const pkg = $("input-package");
  const oferta = $("input-oferta");
  const goals = Array.from(form.querySelectorAll(".goal-checkbox"));
  const cityButtons = Array.from(form.querySelectorAll("[data-city]"));

  const out = {
    business: $("preview-business"),
    city: $("preview-city"),
    industry: $("preview-industry"),
    pkg: $("preview-package"),
    description: $("preview-description"),
    initial: $("preview-initial"),
    monthly: $("preview-monthly"),
    oferta: $("preview-oferta"),
    goals: $("preview-goals"),
    wa: $("preview-wa"),
    copyBtn: $("copy-btn"),
    copyStatus: $("copy-status"),
  };

  const setText = (el, text) => {
    if (el && el.textContent !== text) el.textContent = text;
  };

  const state = () => {
    const name = pkg.value in PACKAGE_DETAILS ? pkg.value : "Vértice Negocio Activo";
    return {
      business: business.value.trim(),
      industry: industry.value,
      city: city.value.trim(),
      pkgName: name,
      details: PACKAGE_DETAILS[name],
      oferta: oferta.checked,
      goals: goals.filter((g) => g.checked).map((g) => g.value),
    };
  };

  const buildMessage = (s) => {
    const lines = [
      "Hola, equipo de Vértice — Digital Solutions.",
      "Me gustaría solicitar un diagnóstico gratuito para mi negocio:",
      "",
      `• Negocio: ${s.business || "Mi negocio"}`,
      `• Giro: ${s.industry}`,
      `• Ciudad: ${s.city || "Orizaba / Córdoba, Veracruz"}`,
      `• Paquete de interés: ${s.pkgName}`,
      `• Inversión estimada: ${s.details.initialPrice} (pago único) + ${s.details.monthlyPrice}`,
    ];
    if (s.oferta) lines.push("• Quiero aplicar a la oferta de lanzamiento (30% de descuento en el pago inicial)");
    lines.push("", "Objetivos principales:");
    if (s.goals.length) s.goals.forEach((g) => lines.push(`• ${g}`));
    else lines.push("• Presencia digital profesional a la medida");
    return lines.join("\n");
  };

  const cityLabel = (c) => {
    if (!c) return "Orizaba, Veracruz";
    return VERACRUZ_CITIES.includes(c.toLowerCase()) ? `${c}, Veracruz` : c;
  };

  const renderGoals = (list) => {
    const key = list.join("|");
    if (out.goals.dataset.key === key) return;
    out.goals.dataset.key = key;
    out.goals.replaceChildren();
    if (!list.length) {
      const li = document.createElement("li");
      li.className = "text-sm text-slate-400";
      li.textContent = "Selecciona al menos un objetivo";
      out.goals.append(li);
      return;
    }
    list.forEach((g) => {
      const li = document.createElement("li");
      li.className =
        "rounded-lg border border-vertice-teal/40 bg-vertice-teal/20 px-2.5 py-1 text-xs font-semibold text-emerald-200";
      li.textContent = g;
      out.goals.append(li);
    });
  };

  const syncCityButtons = () => {
    const current = city.value.trim().toLowerCase();
    let matched = false;
    cityButtons.forEach((b) => {
      const on = b.dataset.city !== "" && b.dataset.city.toLowerCase() === current;
      if (on) matched = true;
      b.setAttribute("aria-pressed", String(on));
    });
    const other = cityButtons.find((b) => b.dataset.city === "");
    if (other) other.setAttribute("aria-pressed", String(!matched && current !== ""));
  };

  const update = () => {
    const s = state();
    setText(out.business, s.business || "Tu Negocio");
    setText(out.city, cityLabel(s.city));
    setText(out.industry, s.industry);
    setText(out.pkg, s.pkgName);
    setText(out.description, s.details.description);
    setText(out.initial, s.details.initialPrice);
    setText(out.monthly, s.details.monthlyPrice);
    out.oferta.hidden = !s.oferta;
    renderGoals(s.goals);
    out.wa.href = waUrl(buildMessage(s));
    syncCityButtons();
  };

  // Preselección por parámetros de URL
  const params = new URLSearchParams(location.search);
  const pParam = params.get("paquete");
  if (pParam && PACKAGE_PARAM[pParam]) pkg.value = PACKAGE_PARAM[pParam];
  const gParam = params.get("giro");
  if (gParam && GIRO_PARAM[gParam]) industry.value = GIRO_PARAM[gParam];
  if (params.get("oferta") === "1") oferta.checked = true;

  form.addEventListener("input", update);
  form.addEventListener("change", update);

  cityButtons.forEach((b) =>
    b.addEventListener("click", () => {
      city.value = b.dataset.city;
      if (b.dataset.city === "") city.focus();
      update();
    })
  );

  // Copiar resumen (con respaldo para navegadores sin Clipboard API)
  const fallbackCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.append(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  };

  const showCopyStatus = (ok) => {
    out.copyStatus.classList.remove(COPY_OK_CLASS, COPY_ERR_CLASS);
    out.copyStatus.classList.add(ok ? COPY_OK_CLASS : COPY_ERR_CLASS);
    out.copyStatus.textContent = ok
      ? "¡Resumen copiado! Listo para pegar y enviar."
      : "No se pudo copiar. Selecciona y copia el texto manualmente.";
  };

  out.copyBtn.addEventListener("click", async () => {
    const text = buildMessage(state());
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = fallbackCopy(text);
      }
    } else {
      ok = fallbackCopy(text);
    }
    showCopyStatus(ok);
  });

  // Botón fijo "Ver mi propuesta" (celular): se oculta cuando la vista previa está en pantalla
  const jump = $("jump-preview");
  const preview = $("vista-previa");
  if (jump && preview && "IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => {
        jump.hidden = entry.isIntersecting;
      },
      { threshold: 0.15 }
    ).observe(preview);
  }

  update();
}

/* ---------- Arranque ---------- */
initWhatsAppLinks();
initMobileMenu();
initOfertaCupos();
initGirosTabs();
initQuote();
