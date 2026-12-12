import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseCatalogo } from "../src/server/catalogo.js";

test("lee el catálogo real de public/js/catalogo.js", () => {
  const texto = readFileSync(new URL("../public/js/catalogo.js", import.meta.url), "utf8");
  const cat = parseCatalogo(texto);
  assert.equal(cat.marca, "Siempre Listo");
  assert.equal(cat.productos.length, 3);
  for (const p of cat.productos) assert.ok(p.nombre && "precio" in p);
  assert.equal(typeof cat.combo.precio, "number");
});

test("acepta comentarios, comillas simples, comas finales y null", () => {
  const cat = parseCatalogo(`// x
    window.SIEMPRE_LISTO = { a: 'it\\'s', b: null, /* c */ c: [1, 2,], d: "http://x.co//y", };`);
  assert.deepEqual(cat, { a: "it's", b: null, c: [1, 2], d: "http://x.co//y" });
});

test("rechaza valores que no son datos", () => {
  assert.throws(() => parseCatalogo("window.SIEMPRE_LISTO = { a: precio };"));
  assert.throws(() => parseCatalogo("window.SIEMPRE_LISTO = { a: `x` };"));
});
