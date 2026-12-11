# Analítica · Siempre Listo

Cómo conectar la landing a **Google Analytics 4 (GA4)** usando **Google Tag Manager (GTM)**, y cómo dejar listos **Google Search Console** y el **Perfil de Empresa de Google**.

Versión 1 · 11 de diciembre de 2026. Google cambia sus menús con frecuencia: si un nombre no coincide, busca la opción equivalente en la pantalla.

---

## 1. Qué ya quedó hecho en el código

| Pieza | Dónde | Qué hace |
|---|---|---|
| Campo `medicion.gtm` | `public/js/catalogo.js` | Ahí va el ID del contenedor de GTM (`GTM-XXXXXXX`). Vacío = no se carga nada. |
| `tracking.js` | `public/js/tracking.js` | Carga GTM, aplica **Consent Mode v2** y muestra el aviso de cookies. Es la única puerta hacia Google (PROYECTO.md §8.1). |
| Evento `whatsapp_click` | `public/js/main.js` | Cada clic a un botón de WhatsApp envía a `dataLayer`: `producto`, `valor`, `moneda` (COP) y `ubicacion`. |
| Aviso de cookies | Esquina inferior | «Aceptar / Rechazar». Hasta que la persona acepta, GA4 no guarda cookies (`analytics_storage = denied`). La publicidad queda siempre en `denied` porque aún no hay anuncios. |
| Enlace «Preferencias de cookies» | Pie de página | Vuelve a abrir el aviso. |

Por qué GTM y no el código de GA4 directo: lo pide el documento maestro (PROYECTO.md §8.1 y §8.4). Así, después se agregan Meta Pixel y Google Ads desde GTM sin tocar el código y sin duplicar etiquetas.

---

## 2. Crear la propiedad de GA4 (10 minutos)

1. Entra a **analytics.google.com** con la cuenta de Google del negocio.
2. **Administrar** (engranaje) → **Crear** → **Cuenta**. Nombre: `Siempre Listo`.
3. Crea la **propiedad**:
   - Nombre: `Siempre Listo · Landing`.
   - Zona horaria: **Colombia (GMT-5)**. Moneda: **Peso colombiano (COP)**.
4. Datos de la empresa: categoría *Compras*, tamaño *Pequeña*. Objetivo: **Generar oportunidades de venta (leads)**.
5. **Flujo de datos** → **Web**:
   - URL: la dirección donde está publicada la landing.
   - Nombre: `Landing web`.
   - Deja activada la **Medición mejorada** (vistas de página, desplazamiento y clics salientes).
6. Copia el **ID de medición**: empieza por `G-`. Lo usarás en el paso 3.

---

## 3. Crear el contenedor de GTM y la etiqueta de GA4

1. Entra a **tagmanager.google.com** → **Crear cuenta**.
   - Cuenta: `Siempre Listo`. País: Colombia.
   - Contenedor: la dirección de la landing. Plataforma: **Web**.
2. Copia el ID del contenedor: empieza por `GTM-`. Ignora el código que GTM te muestra para pegar en la página: ya está en `tracking.js`.
3. **Etiqueta 1 · Etiqueta de Google (GA4):**
   - Etiquetas → Nueva → *Etiqueta de Google*.
   - ID de etiqueta: tu `G-XXXXXXX`.
   - Activador: **Initialization - All Pages**.
   - Nombre: `GA4 · Configuración`.
4. **Variables** (Variables → Variables definidas por el usuario → Nueva → *Variable de capa de datos*). Crea una por cada fila:

   | Nombre de la variable en GTM | Nombre en la capa de datos |
   |---|---|
   | `DLV producto` | `producto` |
   | `DLV valor` | `valor` |
   | `DLV moneda` | `moneda` |
   | `DLV ubicacion` | `ubicacion` |

5. **Activador** (Activadores → Nuevo → *Evento personalizado*):
   - Nombre del evento: `whatsapp_click`.
   - Nombre del activador: `Clic WhatsApp`.
6. **Etiqueta 2 · Evento de GA4:**
   - Etiquetas → Nueva → *Google Analytics: Evento de GA4*.
   - ID de medición: tu `G-XXXXXXX`.
   - Nombre del evento: **`generate_lead`**. Es el nombre oficial de GA4 para un posible cliente; no inventes otro.
   - Parámetros del evento:

     | Parámetro | Valor |
     |---|---|
     | `currency` | `{{DLV moneda}}` |
     | `value` | `{{DLV valor}}` |
     | `producto` | `{{DLV producto}}` |
     | `ubicacion` | `{{DLV ubicacion}}` |

   - Activador: `Clic WhatsApp`.
   - Nombre: `GA4 · generate_lead (WhatsApp)`.
7. **Consentimiento:** en Administrar → Configuración del contenedor, activa **Habilitar resumen de consentimiento**. Las dos etiquetas de Google ya respetan Consent Mode; no agregues requisitos extra.
8. Aún **no publiques**: primero prueba (sección 5).

**Atajo: importar el contenedor ya armado.** El archivo `docs/gtm/contenedor-siempre-listo.json` trae las 2 etiquetas, el activador y las variables de los pasos 3 a 6.
1. En GTM: Administrar → **Importar contenedor** → elige el archivo.
2. Espacio de trabajo: *Existente*. Opción: **Combinar** → *Cambiar nombre de los elementos en conflicto*.
3. Abre Variables → **GA4 ID** y cambia `G-XXXXXXXXXX` por tu ID de medición real.
4. Si la importación da error, haz los pasos a mano: el resultado es el mismo.

> Importante: un clic en WhatsApp **no es una venta**. Es un *lead*. La venta (`purchase`) solo se marcará cuando exista un pedido confirmado (PROYECTO.md §8.2).

---

## 4. Poner el ID en la landing

En `public/js/catalogo.js`:

```js
medicion: {
  gtm: "GTM-XXXXXXX", // el ID real de tu contenedor
},
```

Se sube a GitHub y Cloudflare publica el cambio. Si me pasas el ID, yo hago este cambio.

El ID de GTM **no es secreto**: cualquiera lo ve en el código de una página. No es una contraseña.

---

## 5. Probar antes de publicar

1. En GTM, botón **Vista previa** → escribe la dirección de la landing. Se abre **Tag Assistant**.
2. En la landing, pulsa **Aceptar** en el aviso de cookies.
3. Pulsa un botón de **Pedir por WhatsApp**. En Tag Assistant debe aparecer el evento `whatsapp_click` y la etiqueta `GA4 · generate_lead (WhatsApp)` como **activada**.
4. En GA4 → Administrar → **DebugView**: debe aparecer `generate_lead` con `value` y `currency`.
5. Prueba también **Rechazar**: la etiqueta no debe guardar cookies.
6. Si todo está bien, en GTM pulsa **Enviar** → **Publicar**. Nombre de versión: `v1 · GA4 + lead WhatsApp`.

---

## 6. Marcar la conversión en GA4

1. Espera a que `generate_lead` aparezca en GA4 → Administrar → **Eventos** (puede tardar hasta 24 horas).
2. Márcalo como **evento clave**.
3. Informes útiles para el diplomado:
   - **Adquisición de tráfico:** de qué red llega la gente. Aquí se ven los UTM del manual de redes.
   - **Eventos:** cuántos `generate_lead` hay por `producto` y por `ubicacion` (qué botón convence más).
   - **Embudo** en Explorar: `page_view` → `scroll` → `generate_lead`.

Para ver `producto` y `ubicacion` en los informes, regístralos en Administrar → **Definiciones personalizadas** → *Crear dimensión personalizada*, con alcance **Evento**.

---

## 7. Google Search Console

1. Entra a **search.google.com/search-console** → **Agregar propiedad**.
2. Elige **Prefijo de URL** con la dirección de la landing. Si ya tienes dominio propio, mejor elige **Dominio** y verifica con un registro DNS.
3. Verificación: con GA4 o GTM ya publicados, elige la opción **Google Tag Manager**, que es la más rápida.
4. **Ojo:** hoy la landing tiene `<meta name="robots" content="noindex">` a propósito, mientras está en borrador. Google **no la mostrará** en resultados hasta que se quite. Quítalo solo cuando tengas WhatsApp, precios y páginas legales listos.
5. Después: **Sitemaps** e **Inspección de URLs** → *Solicitar indexación*.

---

## 8. Perfil de Empresa de Google (Google Business Profile)

1. Entra a **business.google.com** → *Agregar empresa*. Nombre: `Siempre Listo`.
2. Categoría: busca la más cercana, por ejemplo *Tienda de artículos de emergencia* o *Tienda en línea*.
3. Como vendes por envío y no tienes tienda física, elige **sin ubicación para clientes** y define **zonas de servicio** (ciudades o departamentos a los que envías). Solo pon zonas que la transportadora cubra de verdad.
4. Teléfono: el mismo WhatsApp del negocio. Sitio web: la landing **con UTM**:
   `https://DOMINIO/?utm_source=google&utm_medium=organic&utm_campaign=perfil_empresa`
5. Verificación: Google decide el método (video, llamada, correo). Sigue lo que te pida.
6. Sube fotos reales de los productos y publica las mismas novedades que en redes.

---

## 9. Qué falta para que funcione (lista corta)

- [ ] Crear la propiedad GA4 y copiar el `G-…`.
- [ ] Crear el contenedor GTM y copiar el `GTM-…`.
- [ ] Configurar las 2 etiquetas, las 4 variables y el activador.
- [ ] Poner el `GTM-…` en `catalogo.js` (lo puedo hacer yo).
- [ ] Probar con Vista previa y publicar el contenedor.
- [ ] Marcar `generate_lead` como evento clave.
- [ ] Completar la política de privacidad con la sección de cookies y analítica, revisada antes de publicar.
- [ ] Número real de WhatsApp: sin él, los clics se miden, pero no llegan pedidos.
