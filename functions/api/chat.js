// POST /api/chat — asistente de ventas del widget de la página (PROYECTO.md §7).
// El navegador manda el historial corto; aquí se valida, se agrega el prompt del sistema
// con el catálogo y se consulta al proveedor de IA (Nemotron de NVIDIA por defecto).
// La llave vive solo en el secreto NVIDIA_API_KEY del Worker.
import { cargarCatalogo } from "../../src/server/catalogo.js";
import { responder, whatsappDe, VERSION_PROMPT } from "../../src/server/asistente.js";
import { validarEntradaChat, LIMITES } from "../../src/server/validators.js";
import { ErrorProveedor } from "../../src/server/ai-provider.js";

const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
const responderJson = (cuerpo, status = 200, extra = {}) =>
  new Response(JSON.stringify(cuerpo), { status, headers: { ...JSON_HEADERS, ...extra } });

// Límite de frecuencia: usa el binding CHAT_RATE_LIMIT si existe (Workers Rate Limiting);
// si no, un contador en memoria por instancia (aproximado, mejor que nada).
const VENTANA_MS = 60 * 1000;
const MAX_POR_VENTANA = 8;
const contadores = new Map();
async function permitido(env, ip) {
  if (env.CHAT_RATE_LIMIT?.limit) {
    const { success } = await env.CHAT_RATE_LIMIT.limit({ key: ip });
    return success;
  }
  const ahora = Date.now();
  if (contadores.size > 5000) contadores.clear();
  const c = contadores.get(ip);
  if (!c || c.desde + VENTANA_MS < ahora) { contadores.set(ip, { desde: ahora, n: 1 }); return true; }
  c.n++;
  return c.n <= MAX_POR_VENTANA;
}

function mensajeAmable(cat, motivo) {
  const wa = whatsappDe(cat);
  const salida = wa ? ` Escríbenos por WhatsApp al ${wa.visible} y con mucho gusto te ayudamos.` : " Inténtalo de nuevo en un ratico.";
  const inicio = {
    ocupado: "Uy, vas muy rápido y necesito un momentico para ponerme al día.",
    caido: "Uy, qué pena, en este momento no me puedo conectar.",
  }[motivo];
  return inicio + salida;
}

export async function onRequestPost({ request, env }) {
  const id = crypto.randomUUID().slice(0, 8);
  const url = new URL(request.url);

  // Solo desde la misma página
  const origen = request.headers.get("Origin");
  if (origen && origen !== url.origin) return responderJson({ error: "Origen no permitido" }, 403);
  if (!(request.headers.get("Content-Type") || "").includes("application/json")) {
    return responderJson({ error: "Se espera JSON" }, 415);
  }
  const largo = Number(request.headers.get("Content-Length") || 0);
  if (largo > LIMITES.bytesCuerpo) return responderJson({ error: "Cuerpo demasiado grande" }, 413);

  const texto = await request.text();
  if (texto.length > LIMITES.bytesCuerpo) return responderJson({ error: "Cuerpo demasiado grande" }, 413);
  let cuerpo;
  try { cuerpo = JSON.parse(texto); } catch { return responderJson({ error: "JSON inválido" }, 400); }
  const entrada = validarEntradaChat(cuerpo);
  if (entrada.error) return responderJson({ error: entrada.error }, 400);

  let catalogo;
  try {
    catalogo = await cargarCatalogo(env, url.origin);
  } catch (e) {
    console.error(JSON.stringify({ id, ruta: "/api/chat", error: "catalogo", detalle: e.message }));
    return responderJson({ error: "no_disponible", respuesta: mensajeAmable(null, "caido") }, 503);
  }

  const ip = request.headers.get("CF-Connecting-IP") || "desconocida";
  if (!(await permitido(env, ip))) {
    return responderJson({ error: "limite", respuesta: mensajeAmable(catalogo, "ocupado") }, 429, { "Retry-After": "60" });
  }

  try {
    const respuesta = await responder({ env, catalogo, historial: entrada.historial });
    return responderJson({ respuesta: respuesta.slice(0, LIMITES.caracteresRespuesta), version: VERSION_PROMPT });
  } catch (e) {
    const codigo = e instanceof ErrorProveedor ? e.codigo : "interno";
    console.error(JSON.stringify({ id, ruta: "/api/chat", error: codigo, estado: e.estado ?? null, detalle: e.message }));
    return responderJson({ error: "no_disponible", respuesta: mensajeAmable(catalogo, "caido") }, 503);
  }
}
