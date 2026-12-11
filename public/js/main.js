// Landing Siempre Listo: pinta el catálogo y arma los enlaces de WhatsApp.
// Cada clic a WhatsApp se envía a dataLayer como evento "whatsapp_click"
// (tracking.js carga GTM y el consentimiento; en GTM se envía a GA4 como generate_lead).
(function () {
  const cfg = window.SIEMPRE_LISTO;
  if (!cfg) return;

  window.dataLayer = window.dataLayer || [];

  // Ilustraciones definidas como <symbol id="p-..."> en index.html; se usan mientras no haya foto real.
  const ILUSTRACION = { bateria: "p-bateria", radio: "p-radio", kit: "p-kit" };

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
            ? `<img src="${esc(p.imagen)}" alt="${esc(p.nombre)}" loading="lazy" width="480" height="480">`
            : `<svg viewBox="0 0 200 200" aria-hidden="true"><use href="#${ILUSTRACION[p.icono] || "p-kit"}"/></svg><span class="tag">Ilustración · foto real pendiente</span>`}
        </div>
        <div class="product-body">
          <h3>${esc(p.nombre)}</h3>
          <p class="gancho">${esc(p.gancho)}</p>
          <p class="para-quien">${esc(p.paraQuien)}</p>
          <ul class="specs">
            ${p.specs.map((s) => `<li${/PENDIENTE/.test(s) ? ' class="pendiente"' : ""}>${esc(s)}</li>`).join("")}
          </ul>
          <div class="buy">
            <p class="price">${precioTexto(p.precio)}</p>
            <a class="btn js-wa" data-producto="${esc(p.id)}" href="#contacto">Pedir por WhatsApp</a>
          </div>
        </div>
      </article>`).join(""));
  }

  // --- Desglose del combo: solo si todos los precios son reales (números) ---
  const suma = document.getElementById("combo-suma");
  const precios = cfg.productos.map((p) => p.precio);
  if (suma && precios.every((v) => typeof v === "number")) {
    const separado = precios.reduce((a, v) => a + v, 0);
    const filas = cfg.productos.map((p) => [p.nombre, precioTexto(p.precio)]);
    filas.push(["Comprados por separado", pesos.format(separado)]);
    if (cfg.combo && typeof cfg.combo.precio === "number" && cfg.combo.precio < separado) {
      filas.push(["Ahorras con el combo", pesos.format(separado - cfg.combo.precio)]);
    }
    suma.innerHTML = filas.map(([a, b]) => `<div><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join("");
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
