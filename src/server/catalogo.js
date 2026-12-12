// Lee el catálogo desde public/js/catalogo.js (fuente única de verdad, PROYECTO.md §12.8).
// Cloudflare Workers no permite eval, así que el objeto literal se convierte a JSON
// con un analizador pequeño. Mantén catalogo.js como un objeto literal sencillo:
// comillas dobles o simples, comentarios // o /* */, comas finales y null son válidos;
// no uses funciones, variables ni plantillas `...` dentro del objeto.

const MARCADOR = "window.SIEMPRE_LISTO";
const ESCAPES = { n: "\n", t: "\t", r: "\r" };

export function parseCatalogo(texto) {
  const inicio = texto.indexOf(MARCADOR);
  if (inicio === -1) throw new Error("catalogo.js no define window.SIEMPRE_LISTO");
  const llave = texto.indexOf("{", inicio);
  if (llave === -1) throw new Error("catalogo.js sin objeto");

  let salida = "";
  let profundidad = 0;
  let i = llave;
  for (; i < texto.length; i++) {
    const c = texto[i];
    const sig = texto[i + 1];

    // Comentarios
    if (c === "/" && sig === "/") { while (i < texto.length && texto[i] !== "\n") i++; salida += "\n"; continue; }
    if (c === "/" && sig === "*") { i = texto.indexOf("*/", i + 2); if (i === -1) throw new Error("comentario sin cerrar"); i++; continue; }

    // Cadenas: se reescriben siempre con comillas dobles
    if (c === '"' || c === "'") {
      let valor = "";
      i++;
      for (; i < texto.length && texto[i] !== c; i++) {
        if (texto[i] === "\\") { i++; valor += ESCAPES[texto[i]] ?? texto[i]; continue; }
        if (texto[i] === "\n") throw new Error("cadena sin cerrar");
        valor += texto[i];
      }
      salida += JSON.stringify(valor);
      continue;
    }
    if (c === "`") throw new Error("catalogo.js usa plantillas `...`; usa comillas");

    // Claves sin comillas: identificador seguido de ":"
    if (/[A-Za-z_$]/.test(c)) {
      let id = "";
      while (i < texto.length && /[\w$]/.test(texto[i])) id += texto[i++];
      let j = i;
      while (/\s/.test(texto[j] || "")) j++;
      if (texto[j] === ":") salida += JSON.stringify(id);
      else if (id === "null" || id === "true" || id === "false") salida += id;
      else throw new Error(`valor no permitido en catalogo.js: ${id}`);
      i--;
      continue;
    }

    if (c === "{" || c === "[") profundidad++;
    if (c === "}" || c === "]") profundidad--;
    salida += c;
    if (profundidad === 0) break;
  }
  if (profundidad !== 0) throw new Error("catalogo.js: llaves sin cerrar");

  // Comas finales antes de } o ]
  const json = salida.replace(/,(\s*[}\]])/g, "$1");
  return JSON.parse(json);
}

let cache = null; // { cat, hasta }
const VIDA_CACHE_MS = 5 * 60 * 1000;

// Trae /js/catalogo.js desde los archivos estáticos del Worker.
export async function cargarCatalogo(env, urlBase) {
  if (cache && cache.hasta > Date.now()) return cache.cat;
  const res = await env.ASSETS.fetch(new Request(new URL("/js/catalogo.js", urlBase)));
  if (!res.ok) throw new Error(`catalogo.js respondió ${res.status}`);
  const cat = parseCatalogo(await res.text());
  cache = { cat, hasta: Date.now() + VIDA_CACHE_MS };
  return cat;
}
