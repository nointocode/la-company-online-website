const sharedFeatures = [
  "Optimizamos tu web para Google y asistentes de IA.",
  "Los mapas de calor muestran clics y hasta dónde leen tus visitantes.",
  "Mejoramos la web según su uso real."
];

const contentEditing = "Puedes publicar, editar y borrar contenido.";

export const services = [
  {
    title: "Landing page",
    description: "Convierte las visitas de tus campañas en contactos comerciales.",
    priceLabel: "Rango de precios",
    price: "$300.000 a $800.000 COP",
    features: [
      "Diseño adaptable a celulares.",
      "Formulario de contacto.",
      "Integración con WhatsApp.",
      ...sharedFeatures
    ],
    examples: [
      { project: "Seminario gratuito", reason: "Ver la agenda e inscribirse." },
      { project: "Venta de apartamentos", reason: "Agendar una visita desde un anuncio." }
    ],
    action: "Cotizar landing"
  },
  {
    title: "Sitio corporativo",
    description: "Presenta la empresa, sus servicios y su portafolio.",
    priceLabel: "Rango de precios",
    price: "$400.000 a $1.000.000 COP",
    features: [
      "Diseño personalizado.",
      "Secciones a tu medida.",
      "Formularios de contacto.",
      contentEditing,
      ...sharedFeatures
    ],
    examples: [
      { project: "Estudio de arquitectura", reason: "Mostrar servicios, equipo y obras." },
      { project: "Catálogo de muebles", reason: "Comparar modelos y cotizar por WhatsApp." }
    ],
    action: "Cotizar sitio web"
  },
  {
    title: "Tienda online",
    description: "Muestra y vende productos por internet.",
    priceLabel: "Precio de referencia",
    price: "$4.500.000 COP",
    features: [
      "Catálogo de productos.",
      "Carrito de compras.",
      "Pagos según la plataforma.",
      contentEditing,
      "Seguridad web para proteger los datos de tus clientes.",
      ...sharedFeatures
    ],
    examples: [
      { project: "Venta de muebles", reason: "Usar el carrito, elegir envío y pagar en línea." },
      { project: "Tienda de ropa", reason: "Comprar por talla y color disponibles." }
    ],
    action: "Cotizar tienda online"
  },
  {
    title: "Desarrollo a medida",
    description: "Evaluamos las funciones que necesitas y preparamos una propuesta.",
    priceLabel: "Cotización",
    price: "Precio según alcance",
    note: "Portales, integración de APIs, reservas y automatizaciones a medida.",
    examples: [
      { project: "Reservas en clínicas", reason: "Cruzar agendas de médicos y sedes." },
      { project: "Portal de distribuidores", reason: "Ver precios por volumen y stock por sede." }
    ],
    action: "Consultar proyecto"
  },
  {
    title: "Diseño gráfico y piezas publicitarias",
    description: "Damos forma a tu marca y adaptamos su imagen a cada campaña.",
    priceLabel: "Rango de precios",
    price: "$25.000 a $200.000 COP",
    features: [
      "Identidad visual de marca.",
      "Banners para sitios web.",
      "Piezas publicitarias para redes y anuncios."
    ],
    examples: [
      { project: "Nueva marca de café", reason: "Definir su identidad visual." },
      { project: "Campaña de descuentos", reason: "Crear banners y anuncios para redes." }
    ],
    action: "Cotizar diseño"
  },
  {
    title: "Mantenimiento web",
    description: "Cuidamos tu sitio en WordPress, Shopify o con código a medida.",
    priceLabel: "Rango de precios",
    price: "$200.000 a $800.000 COP",
    features: [
      "Mantenimiento y ajustes del sitio.",
      "Corrección de errores y mejoras.",
      "Creación de plugins."
    ],
    examples: [
      { project: "Tienda en Shopify", reason: "Corregir un error en el carrito." },
      { project: "Sitio en WordPress", reason: "Crear un plugin para gestionar reservas." }
    ],
    action: "Cotizar mantenimiento"
  }
];
