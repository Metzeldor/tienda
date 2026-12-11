// Landing Precavido: pinta el catálogo y arma los enlaces de WhatsApp.
// Cada clic a WhatsApp se envía a dataLayer como evento "whatsapp_click",
// listo para marcarlo como conversión en GTM / GA4 / Google Ads (Fase 2).
(function () {
  const cfg = window.PRECAVIDO;
  if (!cfg) return;

  window.dataLayer = window.dataLayer || [];

  const ICONOS = {
    bateria: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="12" y="8" width="24" height="34" rx="4"/><path d="M20 4h8"/><path d="M26 16l-6 9h8l-6 9"/></svg>',
    radio: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="16" width="36" height="24" rx="4"/><path d="M14 16L34 6"/><circle cx="17" cy="28" r="5"/><path d="M28 24h8M28 28h8M28 32h8"/></svg>',
    kit: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="14" width="36" height="26" rx="4"/><path d="M18 14v-4a2 2 0 012-2h8a2 2 0 012 2v4"/><path d="M24 21v12M18 27h12"/></svg>',
  };

  const pesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const precioTexto = (p) => (typeof p === "number" ? pesos.format(p) : "Precio por confirmar");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // --- Productos ---
  const lista = document.getElementById("lista-productos");
  if (lista) {
    lista.insertAdjacentHTML("beforeend", cfg.productos.map((p) => `
      <article class="product" id="producto-${esc(p.id)}">
        <div class="product-media">
          ${p.imagen
            ? `<img src="${esc(p.imagen)}" alt="${esc(p.nombre)}" loading="lazy" width="480" height="360">`
            : `<div class="product-icon">${ICONOS[p.icono] || ""}<span>Foto real pendiente</span></div>`}
        </div>
        <div class="product-body">
          <h3>${esc(p.nombre)}</h3>
          <p class="gancho">${esc(p.gancho)}</p>
          <p class="para-quien">${esc(p.paraQuien)}</p>
          <ul class="specs">
            ${p.specs.map((s) => `<li${/PENDIENTE/.test(s) ? ' class="pendiente"' : ""}>${esc(s)}</li>`).join("")}
          </ul>
          <p class="price">${precioTexto(p.precio)}</p>
          <a class="btn btn-block js-wa" data-producto="${esc(p.id)}" href="#contacto">Pedir por WhatsApp</a>
        </div>
      </article>`).join(""));
  }

  // --- Textos que dependen de datos verificados ---
  const setTexto = (clave, valor) => {
    if (!valor) return;
    document.querySelectorAll(`[data-texto="${clave}"]`).forEach((el) => { el.textContent = valor; });
  };
  setTexto("cobertura", cfg.envio && cfg.envio.cobertura);
  setTexto("garantia", cfg.garantia && `Garantía: ${cfg.garantia}`);
  if (cfg.envio && cfg.envio.cobertura && cfg.envio.tiempo) {
    setTexto("envio-faq", `${cfg.envio.cobertura}. Tiempo estimado: ${cfg.envio.tiempo}. Te confirmamos tu caso por WhatsApp antes de despachar.`);
  }
  if (cfg.combo) {
    setTexto("combo-nombre", cfg.combo.nombre);
    setTexto("combo-descripcion", cfg.combo.descripcion);
    setTexto("combo-precio", precioTexto(cfg.combo.precio));
  }

  // --- WhatsApp ---
  const porId = Object.fromEntries(cfg.productos.map((p) => [p.id, p]));
  const mensaje = (id) => {
    if (id === "combo") return `Hola, quiero pedir el ${cfg.combo.nombre} (los 3 productos) con pago contra entrega.`;
    const p = porId[id];
    if (p) return `Hola, quiero pedir el ${p.nombre} con pago contra entrega.`;
    return `Hola, quiero información sobre los productos de ${cfg.marca}.`;
  };
  const numero = String(cfg.whatsapp || "").replace(/\D/g, "");

  document.querySelectorAll(".js-wa").forEach((a) => {
    const id = a.dataset.producto || "general";
    if (numero) {
      a.href = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje(id))}`;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.href = "#contacto";
      a.title = "Número de WhatsApp pendiente de configurar";
    }
    a.addEventListener("click", () => {
      window.dataLayer.push({
        event: "whatsapp_click",
        producto: id,
        valor: id === "combo" ? cfg.combo.precio : porId[id] && porId[id].precio,
        moneda: "COP",
        ubicacion: a.closest("section, header, .sticky-cta")?.id || a.closest("header, .sticky-cta")?.className || "pagina",
      });
      if (!numero) document.querySelectorAll(".wa-pendiente").forEach((el) => { el.hidden = false; });
    });
  });

  // --- Desplazamiento suave a anclas internas ---
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const destino = document.querySelector(a.getAttribute("href"));
      if (destino) { e.preventDefault(); destino.scrollIntoView({ behavior: "smooth" }); }
    });
  });
})();
