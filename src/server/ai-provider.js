// Adaptador de proveedor de IA (PROYECTO.md §7.2). Se elige con la variable AI_PROVIDER
// (por defecto "nvidia"). Para cambiar de proveedor, agrega otro adaptador aquí:
// el widget y /api/chat no cambian.

export class ErrorProveedor extends Error {
  constructor(codigo, mensaje, estado = null) {
    super(mensaje);
    this.codigo = codigo; // "sin_llave" | "proveedor" | "tiempo" | "vacio"
    this.estado = estado; // código HTTP de NVIDIA, si lo hubo
  }
}

const NVIDIA_URL = "https://integrate.api.nvidia.com/v1/chat/completions";
export const NVIDIA_MODELOS_URL = "https://integrate.api.nvidia.com/v1/models";
export const NVIDIA_MODELO = "nvidia/nemotron-3-ultra-550b-a55b";
const TIEMPO_MAX_MS = 25000;

// mensajes: [{ role: "system" | "user" | "assistant", content }]
async function nvidia({ env, mensajes, maxTokens }) {
  if (!env.NVIDIA_API_KEY) throw new ErrorProveedor("sin_llave", "Falta el secreto NVIDIA_API_KEY");

  const control = new AbortController();
  const reloj = setTimeout(() => control.abort(), TIEMPO_MAX_MS);
  let res;
  try {
    res = await fetch(NVIDIA_URL, {
      method: "POST",
      signal: control.signal,
      headers: {
        Authorization: `Bearer ${env.NVIDIA_API_KEY}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        model: env.NVIDIA_MODEL || NVIDIA_MODELO,
        messages: mensajes,
        max_tokens: maxTokens,
        temperature: 0.6,
        stream: false,
        reasoning_effort: "none", // respuestas rápidas, sin texto de razonamiento
      }),
    });
  } catch (e) {
    throw new ErrorProveedor(e.name === "AbortError" ? "tiempo" : "proveedor", `NVIDIA no respondió: ${e.name}`);
  } finally {
    clearTimeout(reloj);
  }

  if (res.status !== 200) {
    // 202 = la respuesta sigue en cola; para un chat la tratamos como fallo.
    throw new ErrorProveedor("proveedor", `NVIDIA respondió ${res.status}`, res.status);
  }
  const datos = await res.json().catch(() => null);
  let texto = datos?.choices?.[0]?.message?.content;
  if (typeof texto !== "string") throw new ErrorProveedor("vacio", "NVIDIA respondió sin texto");
  texto = texto.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
  if (!texto) throw new ErrorProveedor("vacio", "NVIDIA respondió sin texto");
  return texto;
}

const PROVEEDORES = { nvidia };

export async function completarChat({ env, mensajes, maxTokens = 450 }) {
  const nombre = (env.AI_PROVIDER || "nvidia").toLowerCase();
  const proveedor = PROVEEDORES[nombre];
  if (!proveedor) throw new ErrorProveedor("proveedor", `AI_PROVIDER desconocido: ${nombre}`);
  return proveedor({ env, mensajes, maxTokens });
}
