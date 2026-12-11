// Medición Siempre Listo (PROYECTO.md §8): única puerta hacia dataLayer y GTM.
// - Carga Google Tag Manager solo si hay un ID en catalogo.js (medicion.gtm).
// - Consent Mode v2: todo empieza en "denied"; la analítica se activa solo si la
//   persona acepta en el aviso. La publicidad sigue en "denied" (aún no hay anuncios).
// - GA4 y sus etiquetas se configuran dentro de GTM, no aquí (evita duplicados).
(function () {
  const cfg = window.SIEMPRE_LISTO || {};
  const gtmId = ((cfg.medicion && cfg.medicion.gtm) || "").trim();
  const CLAVE = "sl_consentimiento_analitica"; // "si" | "no"

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  let eleccion = null;
  try { eleccion = localStorage.getItem(CLAVE); } catch (e) { /* modo privado */ }

  gtag("consent", "default", {
    analytics_storage: eleccion === "si" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500,
  });

  // Sin ID de GTM no se carga nada externo ni se muestra el aviso.
  if (!/^GTM-[A-Z0-9]+$/.test(gtmId)) return;

  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(gtmId);
  document.head.appendChild(s);

  function guardar(valor) {
    try { localStorage.setItem(CLAVE, valor); } catch (e) { /* sin almacenamiento */ }
    gtag("consent", "update", { analytics_storage: valor === "si" ? "granted" : "denied" });
    window.dataLayer.push({ event: "consentimiento_actualizado", analitica: valor });
  }

  function mostrarAviso() {
    if (document.getElementById("aviso-cookies")) return;
    const aviso = document.createElement("div");
    aviso.id = "aviso-cookies";
    aviso.className = "aviso-cookies";
    aviso.setAttribute("role", "region");
    aviso.setAttribute("aria-label", "Preferencias de medición");
    aviso.innerHTML =
      '<p>Usamos Google Analytics para saber cuántas personas visitan la página y qué productos les interesan. ' +
      'No vendemos tus datos. <a href="/legal/privacidad.html">Política de privacidad</a>.</p>' +
      '<div class="aviso-acciones">' +
      '<button type="button" class="btn btn-sm" data-valor="si">Aceptar</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-valor="no">Rechazar</button>' +
      "</div>";
    aviso.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-valor]");
      if (!b) return;
      guardar(b.dataset.valor);
      aviso.remove();
    });
    document.body.appendChild(aviso);
  }

  function iniciar() {
    if (eleccion !== "si" && eleccion !== "no") mostrarAviso();
    document.querySelectorAll(".js-preferencias").forEach((a) => {
      a.hidden = false;
      a.addEventListener("click", (e) => { e.preventDefault(); mostrarAviso(); });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
