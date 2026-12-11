# Auditoría de la landing Siempre Listo frente al Diplomado Venta Digital 5.0

Fecha: 11 de diciembre de 2026 · Versión revisada: rama `claude/diseno-landing` (PR #2, commit `c92c447`).

## Conclusión

La página está bien armada como embudo: historia, productos, combo, pasos de compra, preguntas frecuentes y cierre por WhatsApp. Pero **todavía no puede vender ni medir**, y **su mensaje no sale de una investigación de este negocio**:

1. **El botón de WhatsApp no lleva a ningún chat:** el número está vacío en `catalogo.js`.
2. **No hay Google Tag Manager ni GA4 instalados.** El evento `whatsapp_click` se envía, pero nadie lo recibe. Es el caso de la pregunta 4 de la evaluación de SEM: clics sin conversiones registradas.
3. **No existe la investigación del módulo 2 para Siempre Listo.** Tus talleres del módulo 2 se hicieron con el caso de la agencia de páginas web. El cliente ideal de `docs/MARKETING.md` está marcado como supuesto. Según el semáforo del diplomado, los precios y el «Envío gratis» están en amarillo o rojo: sin fuente confirmada.

## Material revisado

| Fuente (Google Drive) | Qué aporta a la auditoría |
|---|---|
| Guías del participante del módulo 2 (sesiones 1, 2 y 3), docente Andrés Aguirre | Semáforo de datos, Research Brief, radar de competencia, voz del cliente, buyer persona, insights y ética |
| Evaluación final del módulo 3, SEM y Google Ads | Intención de búsqueda, fórmula de presupuesto, ROAS frente a margen, medición del clic a WhatsApp, coherencia entre anuncio y landing |
| Tus ejercicios 1, 2 y 3 del módulo de Analítica | KPIs por etapa (atraer, convertir, retener) y «Analytics configurado desde el primer día» |
| Tu mapa mental del embudo (módulo de Ventas, RevOps y CX) | Las 10 etapas, de la prospección a la fidelización |
| `docs/MARKETING.md` del repositorio | Lo que ya se aplicó del módulo de Marketing Digital y embudo |

**Material que no encontré:** las guías oficiales de los módulos de Marketing Digital y embudo, SEO/GEO y Ventas/RevOps/CX. En esas carpetas solo hay entregas de otros participantes, que no usé. Los puntos de SEO de abajo siguen buenas prácticas generales, no una guía del diplomado.

## Resultado por módulo

Estados: ✅ cumple · 🟡 parcial · ❌ no cumple.

### Marketing digital, embudo y generación de demanda

| Requisito | Estado | Evidencia en la página |
|---|---|---|
| Embudo en la página (descubrir, investigar, evaluar, decidir, cerrar) | ✅ | Portada, historia, productos y combo, pasos de compra, preguntas frecuentes, cierre y botón fijo en móvil |
| Storytelling: problema, conflicto, solución | ✅ | Sección «Nadie planea una emergencia» |
| Escalera de valor y cierre por alternativa | ✅ | Tres productos de entrada y el combo como oferta principal |
| Ganchos reales, sin urgencia falsa | ✅ | Pago contra entrega, «ver antes de pagar» y ningún contador |
| Retención (posventa, referidos) | ❌ | No hay nada después del pedido: ni encuesta, ni referidos, ni lista de contactos con autorización |
| Mensaje basado en el buyer persona y sus insights | ❌ | El titular y los textos son hipótesis: no hay persona ni insights de este negocio |

### Investigación de mercados e inteligencia del cliente (módulo 2)

| Entregable del módulo | Estado para Siempre Listo |
|---|---|
| Research Brief (problema, decisión, preguntas, hipótesis, fuentes, vacíos) | ❌ No existe; el que hiciste es de la agencia |
| Radar de competencia y mapa de posicionamiento | 🟡 Hay una búsqueda inicial del 11 de diciembre (Tecnohogar, Kuarzo, Homecenter, Suescalada, Televentas, Mercado Libre), sin semáforo ni revisión en la Biblioteca de anuncios de Meta |
| Matriz de voz del cliente (motivador, dolor, objeción, expectativa) | ❌ No existe |
| Buyer persona con la fuente de cada rasgo | ❌ Solo un supuesto en `MARKETING.md` |
| Mapa de insights (quiere, pero, porque) | ❌ No existe |
| Semáforo aplicado a los datos publicados | ❌ Ver la tabla siguiente |

**Semáforo de los datos que la página publica hoy:**

| Dato en la página | Semáforo | Motivo |
|---|---|---|
| Precios: $34.900, $39.900, $49.900 y combo $99.900 | 🔴/🟡 | No hay fuente del proveedor. Coinciden con los precios de ejemplo de la primera maqueta. La radio a $39.900 queda muy por debajo del mercado ($65.000 a $185.000 en las tiendas revisadas). |
| «Envío gratis» | 🟡 | No hay cobertura ni tiempos confirmados con la transportadora o con Dropi |
| Especificaciones marcadas PENDIENTE | ✅ | Bien marcadas: no se inventaron |
| Ilustraciones en lugar de fotos | ✅ | Marcadas «Ilustración · foto real pendiente» |

**Oportunidad de posicionamiento (hipótesis por validar):** en la búsqueda no apareció ninguna tienda que venda kit, power bank y radio juntos en un combo con pago contra entrega. Los aparatos «todo en uno» (Homecenter, Suescalada) juntan radio, linterna y power bank, pero no el kit. Esa casilla vacía es la propuesta de valor que hay que probar con clientes.

### SEM y Google Ads (módulo 3)

| Criterio de la evaluación | Estado | Detalle |
|---|---|---|
| Medir el clic a WhatsApp como conversión (pregunta 4) | 🟡 | `whatsapp_click` ya se envía al `dataLayer` (bien), pero no hay GTM, GA4 ni etiqueta de conversión de Google Ads |
| La landing cumple lo que promete el anuncio | 🟡 | Cada producto tiene su enlace propio (`#producto-radio`, etc.) para grupos de anuncios, pero faltan precio confirmado, ciudad o cobertura y tiempo de entrega |
| Palabras clave con intención de compra (pregunta 1) | ❌ | No hay lista de palabras clave. Ejemplos por validar: «radio solar de emergencia precio», «kit de supervivencia contra entrega», «power bank solar Colombia» |
| Presupuesto con la fórmula (pregunta 2) | ❌ | Faltan los datos: tasa de cierre del chat, conversión de la landing y CPC. Presupuesto = ventas meta ÷ (tasa de cierre × conversión de la landing) × CPC |
| ROAS de equilibrio según el margen (pregunta 3) | ❌ | Falta el margen por pedido entregado. ROAS de equilibrio = 1 ÷ margen. Con contra entrega hay que descontar las devoluciones y novedades. |

### Analítica de datos e inteligencia comercial

| Criterio | Estado | Detalle |
|---|---|---|
| Analytics configurado desde el primer día (tu ejercicio 3) | ❌ | No está instalado |
| Seis KPIs por etapa con fórmula, fuente y decisión (tu ejercicio 2) | ❌ | No están definidos para Siempre Listo. Propuesta abajo. |
| Separar el contacto (clic o chat) de la venta efectiva (pedido entregado y pagado) | 🟡 | Está escrito en `PROYECTO.md`; falta aplicarlo en GA4 y en Ads |

**KPIs propuestos (líneas base sin medir, no inventadas):**

| Etapa | KPI | Fórmula y fuente | Decisión que ayuda a tomar |
|---|---|---|---|
| Atraer | Visitas a la landing por canal | GA4, sesiones por fuente o medio | En qué canal invertir |
| Atraer | Tasa de clic a WhatsApp | `whatsapp_click` ÷ sesiones (GA4) | Si es baja: revisar oferta, precio o titular |
| Convertir | Tasa de cierre del chat | Pedidos confirmados ÷ chats nuevos (hoja de registro) | Si es baja: revisar guion de WhatsApp y objeciones |
| Convertir | Tasa de entrega efectiva | Pedidos entregados y pagados ÷ pedidos despachados | Si es baja: confirmar mejor los pedidos y limitar ciudades |
| Retener | Satisfacción | Promedio de una encuesta de 1 a 5 por WhatsApp, 7 días después de la entrega | Ajustar producto o proveedor |
| Retener | Clientes que recompran o refieren | Clientes con recompra o referido ÷ clientes | Medir si vale la pena un programa de referidos |

### Ventas, RevOps y experiencia del cliente

Tu mapa del embudo tiene 10 etapas. La landing cubre la prospección y parte de la propuesta. Faltan:

- **Calificación:** el mensaje de WhatsApp debería pedir la ciudad, para confirmar cobertura antes de vender.
- **Registro de pedidos:** una hoja con los estados (chat, confirmado, despachado, entregado o devuelto) mientras llega el formulario con D1 de la Fase 1.
- **Recaudo contra entrega:** conciliar con la transportadora y anotar el motivo de cada devolución.
- **Posventa:** encuesta, garantía y pedido de referidos, siempre con autorización para mensajes comerciales.

### SEO y búsqueda con IA (criterios generales)

- `<meta name="robots" content="noindex">`: está bien mientras sea una prueba, pero hay que quitarlo antes del lanzamiento.
- **Faltan datos estructurados:** `Product` con precio en COP, `FAQPage` y `Organization`.
- **Falta una imagen para compartir** (`og:image`): los enlaces en WhatsApp y redes salen sin foto.
- **Las preguntas frecuentes en lenguaje natural ayudan** en la búsqueda con IA. Conviene agregar las preguntas reales que aparezcan en Mercado Libre y en los chats.

### Ética, datos y cumplimiento

- **Páginas legales:** las cuatro son borradores y falta la razón social del vendedor (exigido por `PROYECTO.md` §9.5).
- **Testimonios:** no se usaron testimonios inventados. Mantener así hasta tener reseñas reales con autorización.
- **Google Fonts:** la página carga Google Fonts, lo que envía la IP del visitante a Google. Revisar el consentimiento o alojar la fuente dentro del sitio.
- **Datos personales en la investigación:** al hacer la voz del cliente, quitar nombres y teléfonos antes de usar la IA (Ley 1581 de 2012 y Circular 002 de 2024 de la SIC).

## Plan de mejoras (matriz de impacto y esfuerzo del módulo 2)

**Hazlo ya (mucho impacto, poco esfuerzo)**
1. Poner el número de WhatsApp real en `catalogo.js`.
2. Confirmar con el proveedor los precios, la cobertura y los tiempos de envío. Si no están confirmados, volver a «por confirmar».
3. Instalar GTM y GA4 y marcar `whatsapp_click` como conversión. Probarlo en el modo de vista previa de GTM.
4. Cambiar el mensaje de WhatsApp para que pida la ciudad.
5. Abrir una hoja de registro de chats y pedidos con sus estados.

**Planéalo (mucho impacto, más esfuerzo)**
6. Hacer el módulo 2 para Siempre Listo:
   - Research Brief.
   - Voz del cliente con 40 a 60 comentarios: preguntas y reseñas de Mercado Libre sobre kits y radios, más comentarios de TikTok e Instagram.
   - Buyer persona y 3 insights.
   - Con eso, reescribir el titular y los textos de la página.
7. Calcular el margen por pedido entregado y el ROAS de equilibrio antes de pautar.
8. Fotos reales y especificaciones del proveedor.
9. Páginas legales revisadas y razón social.
10. Para el lanzamiento: quitar `noindex`, agregar datos estructurados y `og:image`.

**Después**
11. Formulario de pedido con D1 (Fase 1), integración con Dropi (Fase 4) y programa de referidos.
