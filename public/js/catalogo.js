// Catálogo: fuente única de verdad (PROYECTO.md §12.8).
// Llena los campos marcados con null o "PENDIENTE" con datos REALES del proveedor.
// No inventes especificaciones, precios ni descuentos: la página muestra
// "Precio por confirmar" mientras precio sea null.

window.SIEMPRE_LISTO = {
  marca: "Siempre Listo",

  // Número de WhatsApp con indicativo y sin espacios ni "+", ej.: "573001234567".
  // Vacío = los botones avisan que el número está pendiente.
  whatsapp: "573153287124",

  // Medición (PROYECTO.md §8). ID del contenedor de Google Tag Manager, ej.: "GTM-ABC1234".
  // GA4 se configura DENTRO de GTM con su ID de medición (G-XXXXXXX).
  // Vacío = no se carga ninguna etiqueta externa ni se muestra el aviso de cookies.
  medicion: {
    gtm: "GTM-WQVSRXL6",
  },

  // Cobertura y tiempos de envío verificados con la transportadora / Dropi.
  envio: {
    cobertura: "Envío gratis", // ej.: "Envío a toda Colombia"
    tiempo: null,    // ej.: "2 a 5 días hábiles en ciudades principales"
  },

  // Garantía real que ofrece el proveedor.
  garantia: null, // ej.: "3 meses por defectos de fábrica"

  productos: [
    {
      id: "bateria",
      nombre: "Power bank solar",
      gancho: "Tu celular con carga aunque se vaya la luz.",
      paraQuien: "Para mantenerte comunicado durante un apagón, un viaje o una emergencia.",
      icono: "bateria",
      precio: 34900, // COP, número entero, ej.: 119900
      specs: [
        "Capacidad: PENDIENTE mAh",
        "Panel solar integrado (carga de respaldo)",
        "Puertos: PENDIENTE",
        "Linterna: PENDIENTE",
      ],
      imagen: null, // ej.: "/img/bateria.webp"
    },
    {
      id: "radio",
      nombre: "Radio de emergencia",
      gancho: "Información oficial cuando no hay internet ni señal.",
      paraQuien: "Para escuchar las noticias y los avisos de las autoridades cuando fallan la luz y los datos.",
      icono: "radio",
      precio: 39900,
      specs: [
        "Bandas: PENDIENTE (AM/FM)",
        "Fuentes de energía: PENDIENTE (manivela, solar, pilas)",
        "Linterna: PENDIENTE",
        "Puede cargar el celular: PENDIENTE",
      ],
      imagen: null,
    },
    {
      id: "kit",
      nombre: "Kit de supervivencia",
      gancho: "Lo básico para las primeras horas, en una sola maleta.",
      paraQuien: "Para tener a la mano lo necesario si toca salir de casa o esperar ayuda.",
      icono: "kit",
      precio: 49900,
      specs: [
        "Contenido: PENDIENTE (lista exacta del proveedor)",
        "Número de piezas: PENDIENTE",
        "Estuche: PENDIENTE",
      ],
      imagen: null,
    },
  ],

  // Combo de los 3 productos (oferta principal de la escalera de valor).
  // Solo publica un precio de combo si es real y está verificado.
  combo: {
    nombre: "Combo Siempre Listo",
    descripcion: "Energía, información y lo básico de supervivencia: los tres productos juntos.",
    precio: 99900,
  },
};
