export const projects = [
  {
    slug: "cocina-dona-ana",
    title: "Cocina Doña Ana",
    category: "Diseño y maquetación / comercio local",
    challenge: "El negocio necesitaba una presencia digital clara y atractiva para mostrar su propuesta casera, facilitar pedidos y comunicar ubicación, menú y contacto sin depender únicamente de mensajes manuales.",
    solution: "Diseñamos y maquetamos una landing cálida, rápida y mobile-first, enfocada en antojitos, desayunos y comida local. La experiencia prioriza llamadas a la acción visibles, menú ordenado, ubicación destacada y contacto directo por WhatsApp.",
    result: "La marca obtuvo una presentación digital más profesional, lista para compartir con clientes y convertir visitas en pedidos, llamadas o solicitudes por WhatsApp de forma más sencilla.",
    images: [
      "/projects/cocina-dona-ana-hero.png",
      "/projects/cocina-dona-ana-menu.png",
      "/projects/cocina-dona-ana-ubicacion.png",
    ],
  },
  {
    slug: "easypdf",
    title: "EasyPDF",
    category: "Aplicación web / herramientas para documentos",
    challenge: "Un cliente buscaba crear una plataforma web de herramientas documentales que pudiera distribuirse a escuelas y colegios, facilitando el trabajo con PDFs y archivos de paquetería Office sin instalaciones complejas ni procesos técnicos para los usuarios finales.",
    solution: "Desarrollamos EasyPDF como una plataforma centralizada, rápida y segura, con herramientas para editar, organizar, convertir y gestionar documentos directamente desde el navegador. La experiencia se diseñó para ser clara, escalable y fácil de adoptar por instituciones educativas.",
    result: "El cliente obtuvo una solución lista para presentar y distribuir a escuelas y colegios, con una propuesta de valor clara para estudiantes, docentes y áreas administrativas que necesitan resolver tareas documentales de forma simple.",
    images: [
      "/projects/easypdf-tools.png",
      "/projects/easypdf-pricing.png",
      "/projects/easypdf-faq.png",
    ],
  },
  {
    slug: "aire-residencial",
    title: "Aire Residencial",
    category: "Landing page / servicios",
    challenge: "El cliente necesitaba una landing clara y confiable para presentar sus trabajos de instalación y mantenimiento de aires acondicionados, además de comunicar promociones sin saturar al usuario ni perder credibilidad.",
    solution: "Diseñamos una landing mobile-first con jerarquía visual fuerte, secciones de trabajos realizados, bloque de promociones por equipo y llamadas a la acción visibles para solicitar cotización. La maquetación se optimizó para carga rápida y lectura inmediata.",
    result: "La marca obtuvo un sitio listo para campañas y compartir por WhatsApp, con una presentación más profesional de su servicio y una ruta directa para convertir visitas en solicitudes de cotización.",
    images: [
      "/projects/aire-residencial-landing.png",
      "/projects/aire-residencial-trabajos.png",
      "/projects/aire-residencial-promociones.png",
    ],
  },
  {
    slug: "alwen",
    title: "Alwen",
    category: "Sitio web / catálogo y redes sociales",
    challenge: "Alwen necesitaba empezar su presencia digital desde cero y ordenar su oferta de productos, servicios y fichas técnicas para que los clientes pudieran consultar la información y solicitar cotizaciones.",
    solution: "Creamos el sitio alwen.com.mx con catálogo de 33 productos, 26 fichas técnicas en HTML, URLs limpias para SEO e identidad digital. También configuramos cinco redes sociales para mantener consistencia en los canales de contacto.",
    result: "Alwen cuenta con un sitio funcional para consultar productos y sus especificaciones, una base optimizada para buscadores y cinco perfiles sociales configurados para atender clientes.",
    website: "https://alwen.com.mx",
    images: [
      "/projects/alwen-landing.png",
      "/projects/alwen-cotizacion.png",
      "/projects/alwen-productos.png",
    ],
  },
  {
    slug: "punto-de-venta-abarrotes",
    title: "Punto de Venta para Abarrotes",
    category: "Aplicación web / operación comercial",
    challenge: "Una tienda de abarrotes con más de 350 clientes al día necesitaba agilizar sus ventas, controlar tickets, registrar entradas y salidas de efectivo, y consultar información clave sin depender de procesos manuales o herramientas separadas.",
    solution: "Creamos una aplicación de punto de venta con interfaz oscura, rápida y enfocada en operación diaria. Integramos venta por ticket, búsqueda de productos, cortes de caja, configuración administrativa, control de inventario y dashboard con métricas para monitorear el negocio.",
    result: "El comercio obtuvo una herramienta centralizada para vender más rápido, reducir errores operativos y tener mayor visibilidad sobre ventas, productos, caja e indicadores clave del día.",
    images: [
      "/projects/pos-abarrotes-venta.png",
      "/projects/pos-abarrotes-configuracion.png",
      "/projects/pos-abarrotes-dashboard.png",
    ],
  },
  {
    slug: "deamsys-catalogo-industrial",
    title: "DEAMSYS",
    category: "Catálogo web / sector industrial",
    challenge: "DEAMSYS necesitaba una presencia digital tipo catálogo para presentar equipos industriales, de medición y de seguridad a sus clientes, sin manejar venta directa en línea, pero facilitando solicitudes de cotización claras y rápidas.",
    solution: "Diseñamos y maquetamos una web estilo catálogo con navegación por productos y servicios, fichas visuales, llamadas a cotización y contacto directo. La experiencia se enfocó en transmitir confianza industrial, ordenar el portafolio y guiar al usuario hacia una solicitud comercial.",
    result: "La empresa obtuvo una plataforma profesional para mostrar su oferta, atender prospectos regionales y convertir visitas en oportunidades de cotización sin depender de un e-commerce completo.",
    website: "https://deamsys.com",
    images: [
      "/projects/deamsys-industria.png",
      "/projects/deamsys-catalogo.png",
      "/projects/deamsys-contacto.png",
    ],
  },
];

export type Project = (typeof projects)[number];
