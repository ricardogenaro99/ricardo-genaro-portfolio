import { v4 as uuid } from "uuid";
import {
  kinpetImage,
  quenaImage,
  genaroSpaceImage,
  workfast,
  inicipImage,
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
    name: "typescript",
    label: "TypeScript",
    active: true,
    visible: true,
    logo: "typescript",
    propsStyleLogo: {
      size: sizeIconTech,
      color: "#FFFFFF",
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
    visible: false,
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
  // Solo se muestran como texto: no necesitan icono
  { name: "next", label: "Next.js", visible: false },
  { name: "awsCdk", label: "AWS CDK", visible: false },
  { name: "nestjs", label: "NestJS", visible: false },
  { name: "dynamodb", label: "DynamoDB", visible: false },
  { name: "commander", label: "Commander", visible: false },
  { name: "vitest", label: "Vitest", visible: false },
  { name: "pagefind", label: "Pagefind", visible: false },
  { name: "prisma", label: "Prisma", visible: false },
  { name: "playwright", label: "Playwright", visible: false },
  { name: "styledComponents", label: "styled-components", visible: false },
  { name: "jest", label: "Jest", visible: false },
].map(addId);

export const ICONS_TECH_MAP = ICONS_TECH.reduce((acc, tech) => {
  acc[tech.name] = tech;
  return acc;
}, {});

export const PROJECTS = [
  {
    name: "_kinpet",
    slug: "kinpet",
    featured: true,
    linkImage: kinpetImage,
    image: { width: 1440, height: 890 },
    alt: "Portada de Kinpet, con un perro y el aviso de que su placa fue escaneada",
    tags: [
      "next",
      "react",
      "typescript",
      "postgresql",
      "prisma",
      "tailwind",
      "playwright",
      "vercel",
    ],
    year: "2026",
    metadata: {
      rol: "Diseño y desarrollo full stack",
      tipo: "Identificación de mascotas",
    },
    description:
      "Placas con QR para identificar y recuperar mascotas perdidas. Incluye panel del tutor, tienda y administración de inventario.",
    projects: [
      {
        alias: "ver-sitio",
        linkProject: "https://kinpet.vercel.app",
        prod: true,
      },
    ],
    summary:
      "Quien encuentra a una mascota escanea su placa, ve la ficha y contacta al tutor.",
    flow: {
      title: "cómo vuelve una mascota a casa",
      steps: [
        { name: "Placa QR", detail: "se escanea con la cámara" },
        { name: "Ficha", detail: "muestra cómo contactar al tutor" },
        { name: "Ubicación", detail: "si quien escanea la comparte" },
        { name: "Panel", detail: "el tutor ve el historial" },
      ],
    },
    decisions: [
      {
        title: "Sin aplicación que instalar.",
        text: "La ficha se abre en el navegador del teléfono.",
      },
      {
        title: "Una placa, una mascota.",
        text: "La API rechaza una placa que ya está activa en otra mascota.",
      },
      {
        title: "Stock que no se vende dos veces.",
        text: "El pedido descuenta las unidades solo si alcanzan, en una misma operación.",
      },
      {
        title: "Ficha ligera.",
        text: "Una prueba mide el peso de la página de rescate y falla si crece demasiado.",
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
    tags: [
      "react",
      "node",
      "typescript",
      "hono",
      "postgresql",
      "prisma",
      "zod",
      "turborepo",
      "playwright",
      "vercel",
    ],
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
      {
        title: "Recorridos probados de punta a punta.",
        text: "Playwright cubre desde la compra hasta el escaneo del QR en la puerta.",
      },
    ],
  },
  {
    name: "_genaro_space",
    slug: "genaro-space",
    featured: true,
    linkImage: genaroSpaceImage,
    image: { width: 1097, height: 768 },
    alt: "Portada de genaro-space con el último ensayo publicado",
    tags: [
      "astro",
      "obsidian",
      "typescript",
      "tailwind",
      "zod",
      "pagefind",
      "vercel",
    ],
    year: "2026",
    metadata: {
      rol: "Diseño y desarrollo",
      tipo: "Cuaderno digital",
    },
    description:
      "Mi cuaderno de ensayos, libros, cine y fotos. Escribo en Obsidian y se publica como sitio estático. Hecho con Astro 7, Zod y Pagefind.",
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
      {
        title: "Una imagen para cada nota.",
        text: "Al compilar se genera la imagen que se ve al compartir el enlace.",
      },
    ],
  },
  {
    name: "_aws-cdk-nestjs",
    slug: "aws-cdk-nestjs",
    tags: ["aws", "awsCdk", "nestjs", "typescript", "node", "dynamodb"],
    year: "2026",
    metadata: {
      rol: "Arquitectura y desarrollo",
      tipo: "Plantilla de microservicio",
    },
    description:
      "Plantilla para crear microservicios serverless en AWS con NestJS e infraestructura como código.",
    projects: [
      {
        alias: "ver-repo",
        linkProject:
          "https://github.com/ricardogenaro99/aws-cdk-nestjs-archetype-template",
        prod: true,
      },
    ],
    summary:
      "Punto de partida para microservicios serverless: la aplicación y su infraestructura viven en el mismo repositorio.",
    flow: {
      title: "cómo viaja una petición",
      steps: [
        { name: "API Gateway", detail: "recibe la petición" },
        { name: "Lambda", detail: "NestJS 11" },
        { name: "DynamoDB", detail: "guarda los datos" },
      ],
    },
    decisions: [
      {
        title: "NestJS sin servidor HTTP.",
        text: "En Lambda solo se usa su inyección de dependencias.",
      },
      {
        title: "La infraestructura es código.",
        text: "La API, la función y la tabla se definen con AWS CDK en TypeScript.",
      },
      {
        title: "El dominio no conoce AWS.",
        text: "El acceso a DynamoDB queda detrás de una interfaz.",
      },
      {
        title: "Desarrollo sin desplegar.",
        text: "Un servidor Express levanta la misma API en local.",
      },
    ],
  },
  {
    name: "_scaffolder",
    slug: "scaffolder",
    tags: ["node", "typescript", "commander", "zod", "vitest"],
    year: "2026",
    metadata: {
      rol: "Diseño y desarrollo",
      tipo: "Herramienta de línea de comandos",
    },
    description:
      "Herramienta de terminal que crea proyectos a partir de plantillas de GitHub. Publicada en npm.",
    projects: [
      {
        alias: "ver-npm",
        linkProject:
          "https://www.npmjs.com/package/@ricardogenaro99/scaffolder",
        prod: true,
      },
      {
        alias: "ver-repo",
        linkProject: "https://github.com/ricardogenaro99/cli-scaffolder",
        prod: true,
      },
    ],
    summary:
      "Crea proyectos a partir de plantillas de GitHub y convierte cualquier repositorio en plantilla.",
    flow: {
      title: "cómo nace un proyecto",
      steps: [
        { name: "Plantilla", detail: "de GitHub o local" },
        { name: "Preguntas", detail: "nombre y variables" },
        { name: "Proyecto", detail: "archivos y repositorio Git" },
      ],
    },
    decisions: [
      {
        title: "Nada a medias.",
        text: "Si un paso falla, borra la carpeta que había creado.",
      },
      {
        title: "Revisa antes de empezar.",
        text: "Valida las variables y se detiene si la carpeta ya tiene archivos.",
      },
      {
        title: "También sirve en scripts.",
        text: "Con --yes usa los valores por defecto y no pregunta nada.",
      },
    ],
  },
  {
    name: "_workfast",
    slug: "workfast",
    linkImage: workfast,
    image: { width: 1440, height: 890 },
    alt: "Portada de Workfast con los botones para buscar empleo o publicar una oferta, y ofertas de ejemplo",
    tags: ["next", "react", "typescript", "tailwind", "postgresql", "prisma"],
    year: "2022 - 2026",
    metadata: {
      rol: "Desarrollo full stack",
      tipo: "Plataforma de empleo",
    },
    description:
      "Plataforma de empleo donde los reclutadores publican ofertas y los postulantes siguen cada postulación.",
    projects: [
      {
        alias: "ver-sitio",
        linkProject: "https://workfast.vercel.app",
        prod: true,
      },
    ],
    summary:
      "Una sola aplicación para publicar ofertas, postular con CV y tomar cursos en video. Reemplaza cuatro repositorios de 2022.",
    flow: {
      title: "cómo se conecta todo",
      steps: [
        {
          name: "Postulante y reclutador",
          detail: "una sola aplicación web",
        },
        { name: "Next.js", detail: "páginas y API juntas" },
        {
          name: "PostgreSQL",
          detail: "datos en Neon y archivos privados en Vercel Blob",
        },
      ],
    },
    decisions: [
      {
        title: "De cuatro repositorios a uno.",
        text: "Páginas, API y base de datos se cambian y se prueban juntas.",
      },
      {
        title: "Los CV son privados.",
        text: "Solo los abren su dueño y la empresa que recibió la postulación.",
      },
      {
        title: "El rol se comprueba en el servidor.",
        text: "Cada página y cada ruta revisan quién entra y qué puede hacer.",
      },
    ],
  },
  {
    name: "_inicip",
    slug: "inicip",
    linkImage: inicipImage,
    image: { width: 1657, height: 855 },
    alt: "Portada del portal del INICIP: un guerrero inca ante un muro de piedra y el titular «Ciencia policial hecha en el Perú»",
    tags: ["react", "styledComponents", "jest"],
    year: "2022 - 2026",
    metadata: {
      rol: "Diseño y desarrollo frontend",
      tipo: "Portal institucional",
    },
    description:
      "Portal del instituto de investigación de la Escuela de Posgrado de la PNP, rediseñado en 2026.",
    projects: [
      {
        linkProject: "https://freelance-inicip.vercel.app",
        prod: true,
      },
    ],
    summary:
      "Trabajo freelance de 2022 - 2023 para el INICIP, rediseñado en 2026. Es una muestra de portafolio, no el sitio oficial, y usa datos locales de ejemplo.",
    flow: {
      title: "cómo cambió la fuente del contenido",
      steps: [
        { name: "Proyecto original", detail: "WordPress y su API REST" },
        { name: "La API", detail: "ya no existe" },
        { name: "Demo actual", detail: "datos locales de ejemplo" },
      ],
    },
    decisions: [
      {
        title: "El muro es el índice.",
        text: "Eliges una sección y sus artículos se iluminan.",
      },
      {
        title: "El guerrero reemplaza al carrusel.",
        text: "Sale de la portada de CHAPAQ y se para sobre el muro.",
      },
      {
        title: "Sin menú lateral.",
        text: "Las páginas interiores enlazan a sus hermanas y toman el color de su sección.",
      },
    ],
  },
].map(addId);

export const URL_WSP =
  "https://api.whatsapp.com/send?phone=51933124563&text=Hola,%20estoy%20interesado%20en%20tu%20trabajo…";

export const URL_MAIL =
  "mailto:genaro.choquehuanca.palli@gmail.com?subject=Contacto%20desde%20tu%20portafolio";

export const URL_GITHUB = "https://github.com/ricardogenaro99";

export const URL_GENARO_SPACE = "https://genaro-space.vercel.app/";
