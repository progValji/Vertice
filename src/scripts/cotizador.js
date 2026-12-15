/* Cotizador de /diagnostico. Lo carga src/pages/diagnostico.astro.
   Los precios y descripciones vienen en atributos data-* de las opciones del selector de paquete,
   generados desde src/data/paquetes.ts; ?giro=<id> se busca en data-giro (src/data/giros.ts). */
import { waUrl } from "../data/site";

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
    const opt = pkg.selectedOptions[0] || pkg.options[0];
    return {
      business: business.value.trim(),
      industry: industry.value,
      city: city.value.trim(),
      pkgName: opt.dataset.nombre,
      details: {
        initialPrice: opt.dataset.inicial,
        monthlyPrice: opt.dataset.mensual,
        description: opt.dataset.descripcion,
      },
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
  if (pParam && Array.from(pkg.options).some((o) => o.value === pParam)) pkg.value = pParam;
  const gParam = params.get("giro");
  const giroOpt = gParam && Array.from(industry.options).find((o) => o.dataset.giro === gParam);
  if (giroOpt) industry.value = giroOpt.value;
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

initQuote();
