// proyectos (datos)
const misProyectos = [
    {
    id: 1,
    titulo: "Hospifood Quality",
    descripcion: "Plataforma web para digitalizar encuestas de calidad alimentaria en hospitales públicos de Extremadura (Método COCINHEX), con analítica en tiempo real y asistente IA.",
    descripcionLarga: "Proyecto Final de DAW que reemplaza las encuestas en papel del sistema sanitario público de Extremadura mediante un sistema bidireccional: una interfaz táctil anónima vía QR para pacientes y un panel analítico multi-hospital para responsables de calidad y administradores.",
    retos: "Garantizar el anonimato absoluto del paciente (cumplimiento LOPD/RGPD) sin registro previo, evitando spam mediante control temporal en LocalStorage, y asegurar el aislamiento estricto de datos entre distintos hospitales mediante políticas Row Level Security (RLS) en PostgreSQL.",
    aprendizajes: [
      "Arquitectura multi-inquilino (Multi-tenancy) con PostgreSQL y políticas RLS en Supabase",
      "Diseño accesible Fat Finger y escalas emocionales para pacientes con movilidad reducida",
      "Visualización de métricas en tiempo real (Recharts) y exportación de reportes PDF en cliente",
      "Integración de asistente analítico con Gemini API y alertas críticas automatizadas con EmailJS"
    ],
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Gemini API", "Recharts"],
    imagen: "assets/img/portada_proyecto1.png", // Guarda aquí una captura de la portada o del dashboard
    github: "https://github.com/ronicleal/Hospifood_Quality", // Pon aquí el enlace real de tu repo
    demo: "assets/video/demo_proyecto1.mp4",
    categoria: "tfg"
  },

    {
    id: 2,
    titulo: "LealPCStorge — E-commerce de Hardware",
    descripcion: "Tienda online completa de componentes informáticos desarrollada desde cero en Java EE bajo arquitectura MVC, con carrito asíncrono (AJAX) y sincronización híbrida de sesión.",
    descripcionLarga: "Plataforma web transaccional desarrollada para la asignatura de Desarrollo Web en Entorno Servidor. Permite explorar un catálogo de hardware con filtros multicriterio (categorías, marcas y rango de precios), gestionar una cesta de compra interactiva en tiempo real y formalizar pedidos generando facturas detalladas.",
    retos: "Implementar la persistencia híbrida del carrito mediante Cookies y Filters HTTP para que los usuarios anónimos conserven su cesta y esta se sincronice automáticamente con MySQL al iniciar sesión, además de garantizar la integridad transaccional (commit/rollback en JDBC) al tramitar pedidos.",
    aprendizajes: [
      "Arquitectura limpia en Java EE (Servlets y JSP) aplicando los patrones MVC, DAO y Abstract Factory",
      "Persistencia relacional en MySQL con JDBC, consultas preparadas (PreparedStatement) y control de transacciones",
      "Actualización en tiempo real del carrito y recálculo de IVA mediante peticiones asíncronas (Fetch API / AJAX)",
      "Gestión de archivos Multipart para avatares con validación MIME, sesiones HttpSession y páginas de error personalizadas"
    ],
    tecnologias: ["Java EE", "Servlets & JSP", "MySQL", "JDBC", "AJAX / Fetch", "Bootstrap 5", "Maven"],
    imagen: "assets/img/portada_proyecto2.png", // Guarda aquí una captura de la portada o del carrito
    github: "https://github.com/ronicleal/lealpcstorge", // Tu enlace real del repositorio
    demo: "assets/video/demo_proyecto2.mp4", // Si no está desplegado en un servidor Tomcat público, puedes enlazar al repo o a un vídeo demo
    categoria: "curso"
  },

//   {
//     id: 3,
//     titulo: "",
//     descripcion: "",
//     descripcionLarga: ".",
//     retos: "",
//     aprendizajes: [
      
//     ],
//     tecnologias: ["Java EE", "Servlets & JSP", "MySQL", "JDBC", "AJAX / Fetch", "Bootstrap 5", "Maven"],
//     imagen: "", // Guarda aquí una captura de la portada o del carrito
//     github: "", // Tu enlace real del repositorio
//     demo: "", // Si no está desplegado en un servidor Tomcat público, puedes enlazar al repo o a un vídeo demo
//     categoria: "curso"
//   },

    
]
