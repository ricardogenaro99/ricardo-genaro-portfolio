import { v4 as uuid } from "uuid";
import {
  quenaImage,
  genaroSpaceImage,
  workfast,
  todoImage,
  challengeCart,
  inicipImage,
  inProcessImage,
} from "app/assets/proyectos";

const sizeIconTech = 30;

const addId = (e) => {
  return {
    ...e,
    id: uuid(),
  };
};

export const ICONS_TECH = [
  {
    name: "react",
    label: "React",
    active: true,
    visible: true,
    logo: "react",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#000000",
    },
  },
  {
    name: "angular",
    label: "Angular",
    active: true,
    visible: false,
    logo: "angular",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#EFE5E1",
    },
  },
  {
    name: "html",
    label: "HTML",
    active: true,
    visible: false,
    logo: "html",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "css",
    label: "CSS",
    active: true,
    visible: false,
    logo: "css",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "vue",
    label: "Vue",
    active: true,
    visible: false,
    logo: "vue",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#33475F",
    },
  },
  {
    name: "aws",
    label: "Amazon Web Services",
    active: true,
    visible: true,
    logo: "aws",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#000000",
    },
  },
  {
    name: "node",
    label: "Node JS",
    active: true,
    visible: true,
    logo: "node",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#68A066",
    },
  },
  {
    name: "springBoot",
    label: "Spring Boot",
    active: true,
    visible: true,
    logo: "springBoot",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "astro",
    label: "Astro",
    active: true,
    visible: true,
    logo: "astro",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "obsidian",
    label: "Obsidian",
    active: true,
    visible: true,
    logo: "obsidian",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "hono",
    label: "Hono v4",
    active: true,
    visible: false,
    logo: "hono",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "postgresql",
    label: "PostgreSQL (Neon)",
    active: true,
    visible: false,
    logo: "postgresql",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "turborepo",
    label: "Turborepo",
    active: true,
    visible: false,
    logo: "turborepo",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "vercel",
    label: "Vercel",
    active: true,
    visible: false,
    logo: "vercel",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "typescript",
    label: "TypeScript",
    active: true,
    visible: false,
    logo: "typescript",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "tailwind",
    label: "Tailwind CSS",
    active: true,
    visible: false,
    logo: "tailwind",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
  {
    name: "zod",
    label: "Zod",
    active: true,
    visible: false,
    logo: "zod",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
    },
  },
].map(addId);

export const ICONS_TECH_MAP = ICONS_TECH.reduce((acc, tech) => {
  acc[tech.name] = tech;
  return acc;
}, {});

export const PROJECTS = [
  {
    name: "_genaro_space",
    slug: "genaro-space",
    featured: true,
    linkImage: genaroSpaceImage,
    image: { width: 1097, height: 768 },
    alt: "Portada de genaro-space con el último ensayo publicado",
    tags: ["astro", "obsidian", "typescript", "tailwind", "zod", "vercel"],
    year: "2026",
    metadata: {
      rol: "Diseño y desarrollo",
      tipo: "Cuaderno digital",
    },
    description:
      "Mi cuaderno de ensayos, libros, cine y fotos. Escribo en Obsidian y se publica como sitio estático. Hecho con Astro 7, Zod, Pagefind y Sharp.",
    projects: [
      {
        alias: "ver-sitio",
        linkProject: "https://genaro-space.vercel.app/",
        prod: true,
      },
    ],
    summary:
      "Mi cuaderno de ensayos, libros, cine y fotos. Escribo en Obsidian y un script lo convierte en sitio web.",
    flow: {
      title: "cómo llega una nota a la web",
      steps: [
        { name: "Obsidian", detail: "Mac o iPhone" },
        { name: "Sincronización", detail: "limpia enlaces internos" },
        { name: "Privacidad", detail: "busca rutas privadas" },
        { name: "Astro 7", detail: "valida y publica" },
      ],
    },
    decisions: [
      {
        title: "Un solo lugar para escribir.",
        text: "Las notas nacen en Obsidian. El sitio las copia y nunca las modifica en el origen.",
      },
      {
        title: "Nada privado se publica.",
        text: "Si la revisión encuentra una ruta local o una carpeta privada, la sincronización se detiene.",
      },
      {
        title: "Cada tipo de nota tiene sus campos.",
        text: "Zod comprueba que un libro tenga autor y una película, director, antes de compilar.",
      },
      {
        title: "Búsqueda sin servidor.",
        text: "Pagefind genera el índice al compilar y se consulta desde el navegador.",
      },
    ],
  },
  {
    name: "_quena",
    slug: "quena",
    featured: true,
    linkImage: quenaImage,
    image: { width: 1280, height: 1560 },
    alt: "Portada de Quena, con la opción de organizar un evento y los eventos destacados",
    tags: ["react", "hono", "postgresql", "turborepo", "vercel"],
    year: "2023 - 2026",
    metadata: {
      rol: "Diseño y desarrollo full stack",
      tipo: "Plataforma de conciertos",
    },
    description:
      "Conciertos en vivo y gestión de locales: portal para fans y administración en un solo dominio. Monorepo con React 18, Hono v4 y Neon PostgreSQL.",
    projects: [
      {
        alias: "ver-proyecto",
        linkProject: "https://quena-pe.vercel.app",
        prod: true,
      },
    ],
    summary:
      "Los fans compran entradas y los locales gestionan sus salas, todo en un solo dominio.",
    flow: {
      title: "cómo viaja una compra",
      steps: [
        { name: "Portal de fans", detail: "React 18" },
        { name: "API", detail: "Hono v4" },
        { name: "Base de datos", detail: "Neon PostgreSQL" },
      ],
    },
    decisions: [
      {
        title: "Sin sobreventa.",
        text: "Cada compra bloquea el evento mientras revisa el aforo.",
      },
      {
        title: "El precio lo pone el servidor.",
        text: "La API calcula el total e ignora el importe que envía el navegador.",
      },
      {
        title: "Una entrada, un ingreso.",
        text: "Si se escanea dos veces, la segunda se rechaza.",
      },
    ],
  },
  {
    name: "_workfast",
    slug: "workfast",
    linkImage: workfast,
    image: { width: 1679, height: 898 },
    alt: "Portada de Workfast",
    tags: ["react", "node"],
    year: "2022",
    metadata: {
      rol: "Desarrollo full stack",
      tipo: "Plataforma de empleo",
    },
    description: "Aplicación MERN con API REST para la búsqueda de empleos.",
    projects: [
      // {
      //   alias: "ver-workfast-landing",
      //   linkProject: "https://workfast-landing.vercel.app/",
      //   prod: true,
      // },
      {
        alias: "ver-postulante",
        linkProject: "https://workfast-postulate.vercel.app/",
        prod: true,
      },
      {
        alias: "ver-reclutador",
        linkProject: "https://workfast-recruiter.vercel.app/",
        prod: true,
      },
    ],
    summary:
      "Plataforma de empleo con un portal para quien busca trabajo y otro para quien contrata.",
    flow: {
      title: "cómo se conectan los dos portales",
      steps: [
        { name: "Postulante y reclutador", detail: "dos aplicaciones React" },
        { name: "API REST", detail: "Node.js y Express" },
        { name: "Base de datos", detail: "MongoDB" },
      ],
    },
    decisions: [
      {
        title: "Dos portales, una API.",
        text: "Postulantes y empresas usan aplicaciones distintas sobre los mismos datos.",
      },
      {
        title: "Sesión verificada en el servidor.",
        text: "La API valida el token de Firebase antes de responder.",
      },
      {
        title: "Suscripción de pago.",
        text: "El plan premium se cobra con Stripe.",
      },
    ],
  },
  {
    name: "_todo-app",
    slug: "todo-app",
    linkImage: todoImage,
    image: { width: 858, height: 416 },
    alt: "Lista de tareas de todo-app",
    tags: ["react"],
    year: "2022",
    metadata: {
      rol: "Desarrollo frontend",
      tipo: "Aplicación de una sola página",
    },
    description: "Lista de tareas con almacenamiento en LocalStorage.",
    projects: [
      {
        linkProject: "https://todo-app-challenge-ricardogenaro.vercel.app/",
        prod: true,
      },
    ],
    summary:
      "Lista de tareas con filtros y modo claro u oscuro. Las tareas se guardan en el navegador.",
  },
  {
    name: "_challenge-cart",
    slug: "challenge-cart",
    linkImage: challengeCart,
    image: { width: 1673, height: 877 },
    alt: "Tienda de challenge-cart",
    tags: ["react", "springBoot"],
    year: "2023",
    metadata: {
      rol: "Desarrollo full stack",
      tipo: "Prueba técnica",
    },
    description:
      "Carrito de compras para la prueba de ingeniero de software de XcaleConsulting. La interfaz, hecha con React, se conecta a una API Spring Boot.",
    projects: [
      {
        alias: "ver-repo-frontend",
        linkProject:
          "https://github.com/ricardogenaro99/cart-challenge-frontend",
        prod: true,
      },
      {
        alias: "ver-repo-backend",
        linkProject:
          "https://github.com/ricardogenaro99/cart-challenge-backend",
        prod: true,
      },
    ],
    summary:
      "Carrito de compras para la prueba de ingeniero de software de XcaleConsulting.",
    flow: {
      title: "cómo está separada la API",
      steps: [
        { name: "Entrada", detail: "controladores HTTP" },
        { name: "Dominio", detail: "reglas del carrito" },
        { name: "Salida", detail: "datos en memoria" },
      ],
    },
    decisions: [
      {
        title: "Arquitectura hexagonal.",
        text: "Las reglas del carrito no dependen de HTTP ni de dónde se guardan los datos.",
      },
      {
        title: "Carritos que vencen.",
        text: "Un carrito se descarta si pasa 10 minutos sin cambios.",
      },
      {
        title: "Sin base de datos.",
        text: "Los datos viven en memoria, detrás de un puerto de salida.",
      },
    ],
  },
  {
    name: "_inicip",
    slug: "inicip",
    linkImage: inicipImage,
    image: { width: 1657, height: 855 },
    alt: "Portada del portal del INICIP",
    tags: ["react"],
    year: "2022 - 2023",
    metadata: {
      rol: "Desarrollo frontend",
      tipo: "Portal institucional",
    },
    description:
      "Portal del INICIP, que forma parte de la Escuela de Posgrado de la PNP.",
    projects: [
      {
        linkProject: "https://inicip-escpograpnp.com/",
        prod: false,
      },
    ],
    summary:
      "Portal del INICIP, que forma parte de la Escuela de Posgrado de la PNP.",
  },
].map(addId);

export const URL_WSP =
  "https://api.whatsapp.com/send?phone=51933124563&text=Hola,%20estoy%20interesado%20en%20tu%20trabajo…";

export const URL_MAIL =
  "mailto:genaro.choquehuanca.palli@gmail.com?Subject=SERVICIO%20DESARROLLO%20WEB";

export const URL_GITHUB = "https://github.com/ricardogenaro99";

export const URL_GENARO_SPACE = "https://genaro-space.vercel.app/";
