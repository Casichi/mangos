/* ============================================================
   LÓGICA DE LA LANDING DE MANGOS
   - Rellena textos y precios desde CONFIG
   - Menú móvil, navbar con sombra y enlace activo
   - Tarjetas "Pedir" y formulario que abre WhatsApp
   ============================================================ */
import "./style.css";
import { CONFIG } from "./config.js";

(function () {
  "use strict";

  /* ---------- Utilidades ---------- */
  const digits = (value) => String(value).replace(/\D/g, "");
  // Reemplaza {negocio} y {ciudad} dentro de los mensajes de WhatsApp
  const fillTokens = (text) => text
    .replace(/\{negocio\}/g, CONFIG.businessName)
    .replace(/\{ciudad\}/g, CONFIG.city);
  const waLink = (message) => `https://wa.me/${digits(CONFIG.phone)}?text=${encodeURIComponent(message)}`;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Rellenar textos configurables ---------- */
  document.querySelectorAll("[data-config]").forEach((el) => {
    const value = el.dataset.config.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), CONFIG);
    if (value !== undefined) el.textContent = value;
  });
  document.querySelectorAll("[data-price]").forEach((el) => {
    const value = el.dataset.price.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), CONFIG.prices);
    if (value !== undefined) el.textContent = value;
  });
  // El sello del hero muestra el kilo más barato ("Desde $38 / kg")
  const minKg = Math.min(...Object.values(CONFIG.prices).map((p) => Number(p.kg)));
  document.querySelectorAll("[data-price-min]").forEach((el) => { el.textContent = minKg; });
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  document.title = `${CONFIG.businessName} | Mangos frescos directo del productor`;

  /* ---------- 2. Enlaces de WhatsApp ---------- */
  document.querySelectorAll("[data-wa-msg]").forEach((link) => {
    link.href = waLink(fillTokens(link.dataset.waMsg));
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  /* ---------- 3. Navbar: sombra al hacer scroll ---------- */
  const header = document.getElementById("siteHeader");
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ---------- 4. Menú móvil ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuBackdrop = document.getElementById("menuBackdrop");
  const iconOpen = menuBtn.querySelector(".icon-open");
  const iconClose = menuBtn.querySelector(".icon-close");

  const setMenu = (open) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    mobileMenu.hidden = !open;
    menuBackdrop.hidden = !open;
    iconOpen.hidden = open;
    iconClose.hidden = !open;
  };

  menuBtn.addEventListener("click", () => setMenu(mobileMenu.hidden));
  menuBackdrop.addEventListener("click", () => setMenu(false));
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && !mobileMenu.hidden) setMenu(false);
  });

  /* ---------- 5. Enlace activo en la navegación según la sección visible ---------- */
  const sectionIds = ["variedades", "beneficios", "pedidos", "contacto"];
  const navLinks = document.querySelectorAll("[data-nav]");
  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  // La sección activa es la última cuyo inicio ya cruzó la "línea de lectura"
  // (42 % de la altura visible). Si la página está hasta abajo, gana Contacto
  // aunque el footer sea más corto que esa línea en pantallas grandes.
  const updateActive = () => {
    const doc = document.documentElement;
    const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
    if (atBottom) {
      setActive("contacto");
      return;
    }
    const readingLine = window.innerHeight * 0.42;
    let current = null;
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= readingLine) current = id;
    });
    setActive(current);
  };
  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("resize", updateActive);
  window.addEventListener("load", updateActive);
  updateActive();

  /* ---------- 6. Botones "Pedir" de cada tarjeta: preseleccionan la variedad ---------- */
  const varietySelect = document.getElementById("variedad");
  const nameInput = document.getElementById("nombre");

  document.querySelectorAll("[data-pick]").forEach((button) => {
    button.addEventListener("click", () => {
      varietySelect.value = button.dataset.pick;
      document.getElementById("pedidos").scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      // Pequeño destello para confirmar visualmente la variedad elegida
      varietySelect.classList.remove("field-flash");
      void varietySelect.offsetWidth;
      varietySelect.classList.add("field-flash");
      window.setTimeout(() => {
        varietySelect.classList.remove("field-flash");
        nameInput.focus({ preventScroll: true });
      }, prefersReducedMotion ? 0 : 700);
    });
  });

  /* ---------- 7. Formulario: arma el mensaje y abre WhatsApp ---------- */
  const orderForm = document.getElementById("orderForm");
  const feedback = document.getElementById("orderFeedback");
  const fallbackLink = document.getElementById("orderFallback");

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!orderForm.reportValidity()) return;

    const nombre = document.getElementById("nombre").value.trim();
    const variedad = varietySelect.value;
    const cantidad = Math.max(1, Math.round(Number(document.getElementById("cantidad").value) || 1));
    const unidad = document.getElementById("unidad").value;
    const direccion = document.getElementById("direccion").value.trim().replace(/\s+/g, " ");

    // Texto legible según se pida por kilos o por cajas
    const cantidadTexto = unidad === "kg"
      ? `${cantidad} kg`
      : `${cantidad} ${cantidad === 1 ? "caja" : "cajas"} (10 kg cada una)`;

    const mensaje =
      `¡Hola, ${CONFIG.businessName}! Quiero hacer un pedido de mangos.\n\n` +
      `• Nombre: ${nombre}\n` +
      `• Variedad: ${variedad}\n` +
      `• Cantidad: ${cantidadTexto}\n` +
      `• Dirección de entrega: ${direccion}\n\n` +
      `¿Me confirman disponibilidad, total y día de entrega? ¡Gracias!`;

    const url = waLink(mensaje);

    // El enlace de respaldo sirve si el navegador bloquea la pestaña nueva
    fallbackLink.href = url;
    feedback.hidden = false;

    // Abre WhatsApp (app o web) en una pestaña nueva
    window.open(url, "_blank", "noopener,noreferrer");
    feedback.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
    });
  });

  // Si se edita cualquier campo después de enviar, se oculta la confirmación
  orderForm.addEventListener("input", () => { feedback.hidden = true; });
})();
