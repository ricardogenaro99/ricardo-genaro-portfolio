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
    featured: true,
    linkImage: genaroSpaceImage,
    tags: ["astro", "obsidian", "typescript", "tailwind", "zod", "vercel"],
    metadata: {
      rol: "Diseño y desarrollo",
      tipo: "Cuaderno digital",
    },
    description:
      "Mi cuaderno de ensayos, libros, cine y fotos. Escribo en Obsidian y se publica como sitio estático. Hecho con Astro 7, Zod, Pagefind, Sharp y Cloudflare R2.",
    projects: [
      {
        alias: "ver-sitio",
        linkProject: "https://genaro-space.vercel.app/",
        prod: true,
      },
    ],
  },
  {
    name: "_quena",
    featured: true,
    linkImage: quenaImage,
    tags: ["react", "hono", "postgresql", "turborepo", "vercel"],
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
  },
  {
    name: "_workfast",
    linkImage: workfast,
    tags: ["react", "node"],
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
  },
  {
    name: "_todo-app",
    linkImage: todoImage,
    tags: ["react"],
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
  },
  {
    name: "_challenge-cart",
    linkImage: challengeCart,
    tags: ["react", "springBoot"],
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
  },
  {
    name: "_inicip",
    linkImage: inicipImage,
    tags: ["react"],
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
  },
].map(addId);

export const URL_WSP =
  "https://api.whatsapp.com/send?phone=51933124563&text=Hola,%20estoy%20interesado%20en%20tu%20trabajo…";

export const URL_MAIL =
  "mailto:genaro.choquehuanca.palli@gmail.com?Subject=SERVICIO%20DESARROLLO%20WEB";

export const URL_GITHUB = "https://github.com/ricardogenaro99";

export const URL_GENARO_SPACE = "https://genaro-space.vercel.app/";
