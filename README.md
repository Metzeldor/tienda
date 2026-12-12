# Siempre Listo · tienda web (dropshipping Colombia · pago contra entrega)

Documento maestro: [PROYECTO.md](PROYECTO.md). Léelo antes de modificar código.

**Estado:** landing **Siempre Listo** (3 productos + combo, pedidos por WhatsApp contra entrega) con datos pendientes en `public/js/catalogo.js`. Estrategia comercial en [docs/MARKETING.md](docs/MARKETING.md).

## Estructura
- `public/` — sitio estático (directorio de publicación en Cloudflare Pages).
- `functions/` — rutas server-side (Pages Functions), siempre en la raíz.
- `docs/` — decisiones y runbook de despliegue.
- `src/worker.js` — Worker `tienda`: sirve `public/` y las rutas `/api/health` y `/api/chat`.
- `src/server/` — lógica del asistente: catálogo (`catalogo.js`), prompt (`asistente.js`), proveedor de IA (`ai-provider.js`) y validación.
- `public/js/chat.js` — widget de chat de la página. La llave de NVIDIA va como secreto del Worker (ver RUNBOOK).
- `tests/` — pruebas: `node --test tests/*.test.mjs`.

## Desarrollo local
```
npx wrangler pages dev public
```

## Despliegue
Ver [docs/RUNBOOK.md](docs/RUNBOOK.md).
