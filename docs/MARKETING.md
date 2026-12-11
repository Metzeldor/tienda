# Estrategia de venta digital · Siempre Listo

Cómo se aplica lo aprendido en el Diplomado de Venta Digital a la landing.
Todas las cifras son **por medir**: no hay líneas base todavía.

## 1. Oferta

| Producto | Problema que resuelve | Rol en la escalera de valor |
|---|---|---|
| Power bank solar | Quedarse sin batería en el celular durante un apagón | Producto de entrada |
| Radio de emergencia | No saber qué pasa cuando no hay internet ni señal | Producto de entrada |
| Kit de supervivencia | No tener lo básico si toca salir de casa o esperar ayuda | Producto de entrada |
| **Combo Siempre Listo** (los 3) | Cubrir lo esencial de una vez | **Oferta principal** |

**Cliente ideal (supuesto, hay que validarlo con los chats):** jefes de hogar en
Colombia, de 28 a 55 años, con familia, que viven en zonas con cortes de luz,
lluvias fuertes o riesgo sísmico, y que compran por redes y WhatsApp con pago
contra entrega.

## 2. Embudo en la página

| Etapa (recorrido del cliente) | Sección de la landing | Objetivo |
|---|---|---|
| Descubrimiento | Hero: «Cuando se va la luz…» | Que reconozca el problema |
| Investigación | Historia: problema, conflicto y solución | Conectar con el problema (storytelling) |
| Evaluación | Tarjetas de producto y combo | Comparar y elegir |
| Decisión | «Comprar es así de fácil» y preguntas frecuentes | Quitar fricción y responder objeciones |
| Cierre | CTA final y botón fijo en móvil | Clic a WhatsApp |
| Retención | (Fuera de la página) | Posventa por WhatsApp, encuesta y referidos |

## 3. Ganchos de cierre usados (solo los que son reales)

- **Cierre por alternativa:** «¿un producto o el combo completo?». El cliente elige entre dos opciones, no entre comprar o no.
- **Riesgo bajo:** pago contra entrega, sin pagos por adelantado.
- **Ver antes de pagar:** fotos reales y especificaciones por WhatsApp antes de despachar.
- **Garantía:** solo se publica cuando el proveedor la confirme (`catalogo.js → garantia`).
- **No se usa urgencia falsa:** nada de contadores, «últimas unidades» ni descuentos inventados.

## 4. Objeciones previstas y dónde se responden

| Objeción | Respuesta |
|---|---|
| «¿Y si no llega o es estafa?» | Pago contra entrega (hero, pasos y preguntas frecuentes) |
| «¿Cuánto tarda / llega a mi ciudad?» | Pregunta frecuente de envío; se confirma por WhatsApp |
| «¿Y si sale malo?» | Pregunta frecuente de garantía y política de cambios |
| «No sé cuál necesito» | Pregunta frecuente «¿Qué compro primero?» |
| «Quiero verlo antes» | Pregunta frecuente «¿Puedo ver el producto antes de pagar?» |

## 5. Medición

Cada clic a WhatsApp envía a `dataLayer` este evento:

```js
{ event: "whatsapp_click", producto: "bateria|radio|kit|combo|general", valor, moneda: "COP", ubicacion }
```

En la Fase 2 este evento se marca como conversión en GTM, GA4 y Google Ads.
Así se evita el error del módulo de SEM: tener clics y mensajes reales, pero
0 conversiones registradas.

### KPIs por etapa

| Etapa | KPI | Fórmula | Fuente | Decisión |
|---|---|---|---|---|
| Atraer | Visitas a la landing | Sesiones al mes | GA4 | Si son pocas, más anuncios o cambio de canal |
| Atraer | CTR del anuncio | Clics ÷ impresiones | Google Ads / Meta | Si es bajo, cambiar el texto del anuncio |
| Convertir | Tasa de clic a WhatsApp | `whatsapp_click` ÷ visitas | GA4 | Si es baja, ajustar el hero o la oferta (prueba A/B) |
| Convertir | Tasa de cierre | Pedidos ÷ chats iniciados | Hoja de pedidos | Si es baja, revisar precio, respuestas y tiempo de respuesta |
| Retener | Tasa de entrega efectiva | Pedidos entregados ÷ despachados | Transportadora / Dropi | Si es baja, confirmar mejor los datos antes de despachar |
| Retener | % de pedidos que son combo | Pedidos de combo ÷ pedidos totales | Hoja de pedidos | Si es bajo, reforzar el combo en el chat |

## 6. Google Ads: palabras clave con intención de compra

Empezar con pocas palabras, en concordancia de **frase o exacta**:

- `power bank solar precio`
- `radio de emergencia con manivela`
- `kit de supervivencia colombia`
- `kit de emergencia para el hogar`
- `radio solar contra entrega`

**Palabras negativas iniciales:** `gratis`, `cómo hacer`, `pdf`, `qué es`, `manualidades`, `juego`.

**Presupuesto (fórmula del diplomado):**

```
Leads necesarios = ventas meta ÷ tasa de cierre
Clics necesarios = leads ÷ tasa de conversión de la landing
Inversión        = clics × CPC
ROAS de equilibrio = 1 ÷ margen bruto
```

No lanzar campañas sin conocer el margen neto por pedido **entregado**
(PROYECTO.md §13).

## 7. Primera prueba A/B sugerida

Cambiar una sola variable: el titular del hero.

- A: «Cuando se va la luz, que tu familia no quede incomunicada.»
- B: «Prepárate antes del próximo apagón.»

Métrica principal: tasa de clic a WhatsApp.

## 8. Datos pendientes en `public/js/catalogo.js`

- [ ] Número de WhatsApp
- [ ] Precios reales (de cada producto y del combo)
- [ ] Especificaciones del proveedor (todo lo marcado PENDIENTE)
- [ ] Fotos reales (`public/img/`)
- [ ] Cobertura y tiempos de envío
- [ ] Garantía
- [ ] Razón social y contacto (pie de página y páginas legales)
