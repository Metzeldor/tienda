# Decisiones

| Fecha | Decisión | Motivo |
|-------|----------|--------|
| 2026-11-26 | HTML/CSS/JS vanilla, sin framework | Reducir complejidad en el MVP (ver PROYECTO.md §2.1) |
| 2026-11-26 | Cloudflare Pages, `public/` como directorio de salida, `/functions` en la raíz | Estructura de §2.2 |
| 2026-12-11 | Marca **Precavido** (preparación para emergencias) en lugar de NaturaEsencia | Los productos cambiaron a batería, radio y kit de supervivencia |
| 2026-12-11 | Catálogo en `public/js/catalogo.js` como fuente única; campos sin verificar quedan en `null`/PENDIENTE | No inventar precios ni especificaciones (§12) |
| 2026-12-11 | Cierre por WhatsApp con pago contra entrega antes que el formulario D1 | Publicar rápido y medir; el formulario sigue en la Fase 1 |
| 2026-12-11 | Evento `whatsapp_click` en `dataLayer` | Medir el clic a WhatsApp como conversión (Fase 2) |
| 2026-12-11 | Nuevo diseño visual: naranja de rescate, verde oliva y amarillo señal; tipografía Archivo (Google Fonts) | Estilo de "equipo de campo" aprobado como diseño a implementar; reemplaza navy/naranja |
| 2026-12-11 | Ilustraciones SVG propias de los 3 productos mientras no haya fotos reales, marcadas «Ilustración · foto real pendiente» | No mostrar imágenes que puedan confundirse con el producto real |
| 2026-12-11 | El desglose de precios del combo solo aparece cuando los 3 precios del catálogo son números reales | No inventar precios ni ahorros (§12) |
| 2026-12-11 | Marca visible **Siempre Listo** en lugar de Precavido (página, legales y `catalogo.js`) | Cambio de marca pedido por el usuario; el objeto de catálogo pasa a `window.SIEMPRE_LISTO` |
| 2026-12-11 | Medición con GTM cargado desde `tracking.js` y GA4 configurado dentro de GTM; ID en `catalogo.js` (`medicion.gtm`), vacío = no carga nada | Una sola puerta hacia etiquetas externas (§8.1), sin duplicar gtag; Meta Pixel y Google Ads se agregarán en GTM |
| 2026-12-11 | Consent Mode v2 con todo en `denied` por defecto y aviso «Aceptar / Rechazar» para analítica; publicidad siempre `denied` mientras no haya anuncios | Separar consentimiento de medición (§8.5, Ley 1581) |
| 2026-12-11 | `whatsapp_click` se envía a GA4 como `generate_lead` (evento clave), no como `purchase` | Un clic a WhatsApp es un lead, no una venta (§8.2) |
