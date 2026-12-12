// Widget de chat del asistente (habla con /api/chat, que consulta a Nemotron).
// Sin dependencias. El historial vive solo en esta pestaña (sessionStorage).
(function () {
  const MAX_CARACTERES = 500;
  const CLAVE = "sl-chat";
  const BIENVENIDA = "¡Hola! Qué más pues. Soy el asistente de Siempre Listo. Contame qué necesitás y te ayudo a elegir.";
  const SUGERENCIAS = ["¿Cuánto vale el combo?", "¿Cómo pago?", "¿Qué compro primero?"];

  let mensajes = [];
  try { mensajes = JSON.parse(sessionStorage.getItem(CLAVE)) || []; } catch { mensajes = []; }
  const guardar = () => { try { sessionStorage.setItem(CLAVE, JSON.stringify(mensajes.slice(-20))); } catch {} };

  const raiz = document.createElement("div");
  raiz.className = "chat";
  raiz.innerHTML = `
    <button class="chat-abrir" type="button" aria-expanded="false" aria-controls="chat-panel">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>
      <span>¿Dudas? Pregúntame</span>
    </button>
    <section class="chat-panel" id="chat-panel" role="dialog" aria-label="Chat con el asistente de Siempre Listo" hidden>
      <header class="chat-cabeza">
        <div><b>Asistente Siempre Listo</b><small>Respuestas automáticas con IA</small></div>
        <button class="chat-cerrar" type="button" aria-label="Cerrar el chat">×</button>
      </header>
      <div class="chat-log" aria-live="polite"></div>
      <div class="chat-sugerencias"></div>
      <form class="chat-form">
        <label class="sr" for="chat-texto">Escribe tu pregunta</label>
        <input id="chat-texto" name="texto" type="text" autocomplete="off" maxlength="${MAX_CARACTERES}" placeholder="Escribe tu pregunta…" required>
        <button class="btn" type="submit">Enviar</button>
      </form>
      <p class="chat-nota">Puede equivocarse: confirma precios y tu pedido por WhatsApp. No escribas aquí tu dirección ni datos personales.</p>
    </section>`;
  document.body.appendChild(raiz);

  const abrir = raiz.querySelector(".chat-abrir");
  const panel = raiz.querySelector(".chat-panel");
  const log = raiz.querySelector(".chat-log");
  const form = raiz.querySelector(".chat-form");
  const input = raiz.querySelector("#chat-texto");
  const enviarBtn = form.querySelector("button");
  const sugerencias = raiz.querySelector(".chat-sugerencias");

  const burbuja = (rol, texto, clase = "") => {
    const p = document.createElement("p");
    p.className = `chat-msg chat-${rol} ${clase}`.trim();
    p.textContent = texto; // nunca HTML: el texto del modelo se muestra tal cual
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };

  const pintar = () => {
    log.textContent = "";
    burbuja("asistente", BIENVENIDA);
    mensajes.forEach((m) => burbuja(m.rol, m.texto));
    sugerencias.hidden = mensajes.length > 0;
  };

  SUGERENCIAS.forEach((s) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = s;
    b.addEventListener("click", () => enviar(s));
    sugerencias.appendChild(b);
  });

  const alternar = (mostrar) => {
    panel.hidden = !mostrar;
    abrir.setAttribute("aria-expanded", String(mostrar));
    raiz.classList.toggle("abierto", mostrar);
    if (mostrar) { pintar(); input.focus(); } else { abrir.focus(); }
  };
  abrir.addEventListener("click", () => alternar(panel.hidden));
  raiz.querySelector(".chat-cerrar").addEventListener("click", () => alternar(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) alternar(false); });

  let ocupado = false;
  async function enviar(texto) {
    texto = String(texto || "").trim().slice(0, MAX_CARACTERES);
    if (!texto || ocupado) return;
    ocupado = true;
    enviarBtn.disabled = true;
    sugerencias.hidden = true;
    mensajes.push({ rol: "cliente", texto });
    burbuja("cliente", texto);
    input.value = "";
    const escribiendo = burbuja("asistente", "Escribiendo…", "chat-escribiendo");

    let respuesta;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensajes: mensajes.slice(-8) }),
      });
      const datos = await res.json().catch(() => ({}));
      respuesta = datos.respuesta || "Uy, qué pena, no te pude responder. Escríbenos por WhatsApp y con gusto te ayudamos.";
      if (res.ok) mensajes.push({ rol: "asistente", texto: respuesta });
      else mensajes.pop(); // no guardamos el turno fallido en el historial
    } catch {
      respuesta = "Parece que no hay conexión. Revisa tu internet o escríbenos por WhatsApp.";
      mensajes.pop();
    }
    escribiendo.remove();
    burbuja("asistente", respuesta);
    guardar();
    ocupado = false;
    enviarBtn.disabled = false;
    input.focus();
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); enviar(input.value); });
})();
