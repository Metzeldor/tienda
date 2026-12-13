# Runbook de despliegue (Fase 0)

## Cloudflare Pages (conectando GitHub)
1. Sube este repositorio a GitHub (privado).
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Selecciona el repositorio. Configuración de build:
   - Framework preset: None
   - Build command: (vacío)
   - Build output directory: `public`
4. Deploy. Verifica:
   - La landing carga por HTTPS en `*.pages.dev`.
   - `https://TU-PROYECTO.pages.dev/api/health` responde `{"ok":true}`.
   - Se ve bien en un celular.

## Prueba local (opcional)
```
npx wrangler pages dev public
```

## Chat del asistente (Nemotron de NVIDIA)
El Worker `tienda` atiende `POST /api/chat`. Necesita la llave de NVIDIA como **secreto** (nunca en el código ni en Git).

Guardar la llave (elige una opción):
- Terminal, desde la carpeta del repositorio: `npx wrangler secret put NVIDIA_API_KEY` y pega la llave cuando la pida.
- Panel: Cloudflare Dashboard → Workers & Pages → `tienda` → Settings → Variables and Secrets → Add → tipo **Secret**, nombre `NVIDIA_API_KEY`, valor = la llave → Deploy.

Variables opcionales (tipo Text): `NVIDIA_MODEL` para usar otro modelo de build.nvidia.com sin tocar código (por defecto `nvidia/nemotron-3-ultra-550b-a55b`), `AI_PROVIDER` (por defecto `nvidia`).

Sin la llave, o si NVIDIA falla, el chat contesta con un mensaje amable que lleva al WhatsApp.

Límite de frecuencia: por defecto 8 mensajes por minuto por IP, contados en memoria (aproximado). Para un límite global, agrega un binding de Rate Limiting llamado `CHAT_RATE_LIMIT` en `wrangler.jsonc`; el código lo usa si existe.

Probar en local: copia `.dev.vars.example` a `.dev.vars`, pon tu llave y corre `npx wrangler dev`. Pruebas: `node --test tests/*.test.mjs`.

Diagnóstico temporal: `https://siemprelisto.store/api/estado` dice si el Worker ve la llave, qué responde NVIDIA a una prueba mínima y qué modelos Nemotron ofrece tu cuenta. No muestra la llave. Bórralo (`functions/api/estado.js` y su ruta en `src/worker.js`) cuando el chat funcione.
