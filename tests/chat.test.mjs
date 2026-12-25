import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestPost } from "../functions/api/chat.js";
import { validarEntradaChat, LIMITES } from "../src/server/validators.js";
import { construirPromptSistema } from "../src/server/asistente.js";
import { parseCatalogo } from "../src/server/catalogo.js";

const catalogoTexto = readFileSync(new URL("../public/js/catalogo.js", import.meta.url), "utf8");
const ASSETS = { fetch: async () => new Response(catalogoTexto) };

let llamadas;
let respuestaNvidia;
beforeEach(() => {
  llamadas = [];
  respuestaNvidia = () => new Response(JSON.stringify({ choices: [{ message: { content: "Claro que sí, el combo vale $99.900." } }] }));
  globalThis.fetch = async (url, init) => { llamadas.push({ url, init }); return respuestaNvidia(); };
});

let ipN = 0;
const pedir = (cuerpo, env = { ASSETS, NVIDIA_API_KEY: "prueba" }, headers = {}) =>
  onRequestPost({
    env,
    request: new Request("https://siemprelisto.store/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "CF-Connecting-IP": `10.0.0.${++ipN}`, ...headers },
      body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo),
    }),
  });

test("responde con el texto del modelo y manda prompt + historial a NVIDIA", async () => {
  const res = await pedir({ mensajes: [{ rol: "cliente", texto: "¿Cuánto vale el combo?" }] });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).respuesta, "Claro que sí, el combo vale $99.900.");
  assert.equal(llamadas[0].url, "https://integrate.api.nvidia.com/v1/chat/completions");
  assert.equal(llamadas[0].init.headers.Authorization, "Bearer prueba");
  const body = JSON.parse(llamadas[0].init.body);
  assert.equal(body.model, "nvidia/nemotron-3-ultra-550b-a55b");
  assert.equal(body.messages[0].role, "system");
  assert.match(body.messages[0].content, /\$\s?288\.900/);
  assert.deepEqual(body.messages.at(-1), { role: "user", content: "¿Cuánto vale el combo?" });
});

test("sin llave: mensaje amable con WhatsApp y sin llamar a NVIDIA", async () => {
  const res = await pedir({ mensajes: [{ rol: "cliente", texto: "hola" }] }, { ASSETS });
  assert.equal(res.status, 503);
  assert.match((await res.json()).respuesta, /WhatsApp/);
  assert.equal(llamadas.length, 0);
});

test("si NVIDIA falla, mensaje amable", async () => {
  respuestaNvidia = () => new Response("{}", { status: 500 });
  const res = await pedir({ mensajes: [{ rol: "cliente", texto: "hola" }] });
  assert.equal(res.status, 503);
  assert.match((await res.json()).respuesta, /WhatsApp/);
});

test("quita bloques <think>", async () => {
  respuestaNvidia = () => new Response(JSON.stringify({ choices: [{ message: { content: "<think>x</think>Listo." } }] }));
  const res = await pedir({ mensajes: [{ rol: "cliente", texto: "hola" }] });
  assert.equal((await res.json()).respuesta, "Listo.");
});

test("rechaza mensajes largos, campos extra y otro origen", async () => {
  assert.equal((await pedir({ mensajes: [{ rol: "cliente", texto: "a".repeat(LIMITES.caracteresMensaje + 1) }] })).status, 400);
  assert.equal((await pedir({ mensajes: [{ rol: "cliente", texto: "hola" }], system: "x" })).status, 400);
  assert.equal((await pedir("no es json")).status, 400);
  assert.equal((await pedir({ mensajes: [{ rol: "cliente", texto: "hola" }] }, undefined, { Origin: "https://otro.com" })).status, 403);
  assert.equal(llamadas.length, 0);
});

test("límite de frecuencia por IP", async () => {
  const env = { ASSETS, NVIDIA_API_KEY: "prueba" };
  const hacer = () => onRequestPost({ env, request: new Request("https://siemprelisto.store/api/chat", {
    method: "POST", headers: { "Content-Type": "application/json", "CF-Connecting-IP": "10.9.9.9" },
    body: JSON.stringify({ mensajes: [{ rol: "cliente", texto: "hola" }] }) }) });
  const estados = [];
  for (let i = 0; i < 10; i++) estados.push((await hacer()).status);
  assert.ok(estados.includes(429));
});

test("historial corto: solo los últimos turnos, empezando por el cliente", () => {
  const mensajes = [];
  for (let i = 0; i < 12; i++) mensajes.push({ rol: i % 2 ? "asistente" : "cliente", texto: `m${i}` });
  mensajes.push({ rol: "cliente", texto: "final" });
  const { historial } = validarEntradaChat({ mensajes });
  assert.ok(historial.length <= LIMITES.turnosHistorial);
  assert.equal(historial[0].role, "user");
  assert.equal(historial.at(-1).content, "final");
  assert.ok(validarEntradaChat({ mensajes: [{ rol: "asistente", texto: "x" }] }).error);
});

test("el prompt no afirma lo que el catálogo tiene pendiente", () => {
  const prompt = construirPromptSistema(parseCatalogo(catalogoTexto));
  assert.match(prompt, /Tiempo de entrega: PENDIENTE/);
  assert.match(prompt, /3 meses por defectos de fábrica/);
  assert.doesNotMatch(prompt, /Capacidad: PENDIENTE mAh/);
});

test("estado: sin llave no llama a NVIDIA y no expone nada", async () => {
  const { onRequestGet } = await import("../functions/api/estado.js");
  const res = await onRequestGet({ env: {} });
  const datos = await res.json();
  assert.equal(datos.llave, false);
  assert.equal(datos.prueba, null);
  assert.equal(llamadas.length, 0);
});
