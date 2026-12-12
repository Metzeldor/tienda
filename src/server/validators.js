// Validación de entrada de /api/chat (PROYECTO.md §2.3).
export const LIMITES = {
  bytesCuerpo: 16 * 1024,
  caracteresMensaje: 500,     // lo que escribe el cliente en cada turno
  caracteresRespuesta: 2000,  // respuestas anteriores del asistente que reenvía el navegador
  turnosHistorial: 8,         // solo se envían al modelo los últimos 8 mensajes
};

// Cuerpo esperado: { mensajes: [{ rol: "cliente" | "asistente", texto }] }, el último del cliente.
export function validarEntradaChat(cuerpo) {
  if (!cuerpo || typeof cuerpo !== "object" || Array.isArray(cuerpo)) return { error: "Cuerpo inválido" };
  const extra = Object.keys(cuerpo).filter((k) => k !== "mensajes");
  if (extra.length) return { error: "Campos no permitidos" };
  const { mensajes } = cuerpo;
  if (!Array.isArray(mensajes) || mensajes.length === 0) return { error: "Faltan mensajes" };
  if (mensajes.length > 40) return { error: "Demasiados mensajes" };

  const historial = [];
  for (const m of mensajes) {
    if (!m || typeof m !== "object") return { error: "Mensaje inválido" };
    const rol = m.rol === "cliente" ? "user" : m.rol === "asistente" ? "assistant" : null;
    if (!rol || typeof m.texto !== "string") return { error: "Mensaje inválido" };
    const texto = m.texto.trim();
    if (!texto) continue;
    const max = rol === "user" ? LIMITES.caracteresMensaje : LIMITES.caracteresRespuesta;
    if (texto.length > max) return { error: `Mensaje demasiado largo (máximo ${max} caracteres)` };
    historial.push({ role: rol, content: texto });
  }

  // Últimos N turnos, empezando por un mensaje del cliente y alternando roles.
  let corto = historial.slice(-LIMITES.turnosHistorial);
  while (corto.length && corto[0].role !== "user") corto.shift();
  const alternado = [];
  for (const m of corto) {
    const ultimo = alternado[alternado.length - 1];
    if (ultimo && ultimo.role === m.role) ultimo.content += "\n" + m.content;
    else alternado.push({ ...m });
  }
  if (!alternado.length || alternado[alternado.length - 1].role !== "user") return { error: "El último mensaje debe ser del cliente" };
  return { historial: alternado };
}
