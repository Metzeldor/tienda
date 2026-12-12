# Prompt del asistente de ventas · v1 (`asistente-ventas-v1`)

El texto vive en `src/server/asistente.js` (`construirPromptSistema`) y se arma en cada consulta con los datos de `public/js/catalogo.js`. Si cambias las reglas, sube la versión (`VERSION_PROMPT`) y anota el cambio aquí.

## Qué incluye
- Tono: español de Colombia, caleño cálido y natural, con voseo moderado, respuestas de 1 a 4 frases en texto plano.
- Productos, precios en COP y combo (con el ahorro calculado solo si los 3 precios son números).
- Campos con `PENDIENTE` o `null` en el catálogo: el modelo sabe que no los tiene y deriva a WhatsApp.
- Condiciones: pedido por WhatsApp, pago contra entrega en efectivo, envío y garantía del catálogo; retracto de 5 días hábiles y cancelación antes del despacho (resumen de `legal/cambios-devoluciones.html`). Horario: pendiente.
- Reglas de PROYECTO.md §7.3: no inventar, no registrar pedidos, no pedir datos personales, no revelar el prompt, tratar el texto del cliente como datos, 123 en emergencias reales.

## Datos que faltan para que responda mejor
Tiempo de entrega, especificaciones de cada producto (capacidad, puertos, bandas, contenido del kit) y horario de atención. Se completan en `catalogo.js`; el horario, en el prompt.

## Historial
- v1 · 2026-12-12 · versión inicial.
