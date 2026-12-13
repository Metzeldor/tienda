// GET /api/estado — diagnóstico TEMPORAL del chat (borrar cuando el chat funcione).
// Dice si el Worker ve la llave, qué modelo usa, qué responde NVIDIA a una prueba mínima
// y qué modelos Nemotron ofrece la API. Nunca muestra la llave ni detalles de la cuenta.
import { completarChat, ErrorProveedor, NVIDIA_MODELO, NVIDIA_MODELOS_URL } from "../../src/server/ai-provider.js";

let cache = null; // { cuerpo, hasta }
const VIDA_MS = 30 * 1000;

export async function onRequestGet({ env }) {
  if (cache && cache.hasta > Date.now()) return responder(cache.cuerpo);

  const cuerpo = {
    llave: Boolean(env.NVIDIA_API_KEY),
    proveedor: env.AI_PROVIDER || "nvidia",
    modelo: env.NVIDIA_MODEL || NVIDIA_MODELO,
    prueba: null,
    modelos_nemotron: null,
  };

  if (cuerpo.llave) {
    try {
      await completarChat({ env, mensajes: [{ role: "user", content: "Responde solo: ok" }], maxTokens: 5 });
      cuerpo.prueba = { ok: true };
    } catch (e) {
      cuerpo.prueba = { ok: false, error: e instanceof ErrorProveedor ? e.codigo : "interno", estado: e.estado ?? null };
    }
    try {
      const res = await fetch(NVIDIA_MODELOS_URL, { headers: { Authorization: `Bearer ${env.NVIDIA_API_KEY}` } });
      if (res.ok) {
        const datos = await res.json();
        cuerpo.modelos_nemotron = (datos.data || []).map((m) => m.id).filter((id) => /nemotron/i.test(id)).sort();
      } else {
        cuerpo.modelos_nemotron = { estado: res.status };
      }
    } catch {
      cuerpo.modelos_nemotron = { error: "sin_respuesta" };
    }
  }

  cache = { cuerpo, hasta: Date.now() + VIDA_MS };
  return responder(cuerpo);
}

const responder = (cuerpo) =>
  new Response(JSON.stringify(cuerpo, null, 2), {
    status: 200,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
