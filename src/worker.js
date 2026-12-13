import { onRequestGet as health } from "../functions/api/health.js";
import { onRequestPost as chat } from "../functions/api/chat.js";
import { onRequestGet as estado } from "../functions/api/estado.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/health" && request.method === "GET") {
      return health();
    }
    if (url.pathname === "/api/estado" && request.method === "GET") {
      return estado({ env }); // diagnóstico temporal del chat
    }
    if (url.pathname === "/api/chat") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Método no permitido" }), {
          status: 405,
          headers: { "Content-Type": "application/json", Allow: "POST", "Cache-Control": "no-store" },
        });
      }
      return chat({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
