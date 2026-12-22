import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";

export const SITE_URL = "https://ricardo-genaro-portfolio.vercel.app";

// Al añadir una ruta aquí, actualizar también vercel.json y public/sitemap.xml
export const PAGES_META = [
  {
    path: "/",
    title: "Ricardo Genaro | Tech Lead Backend Developer Specialist",
    description:
      "Portafolio profesional de Genaro Choquehuanca Palli (Ricardo Genaro), Tech Lead Backend Developer Specialist. Experiencia en arquitecturas de microservicios, AWS CDK, Node.js, Spring Boot y resiliencia.",
  },
  {
    path: "/sobre-mi",
    title: "Sobre mí | Ricardo Genaro",
    description:
      "Líder técnico y backend developer con más de 5 años de experiencia en microservicios y plataformas resilientes para seguros y banca/fintech con Node.js, Java y AWS.",
  },
  {
    path: "/sobre-mi/formacion-experiencia",
    title: "Formación y experiencia | Ricardo Genaro",
    description:
      "Experiencia laboral de Ricardo Genaro en Rimac Seguros y Reaseguros, Indra, Chazki y Odybank, y formación en Ingeniería de Sistemas en la UNMSM.",
  },
  {
    path: "/sobre-mi/aptitudes",
    title: "Aptitudes | Ricardo Genaro",
    description:
      "Aptitudes de Ricardo Genaro: análisis inferencial y creativo, juicio crítico para la solución de problemas, aprendizaje rápido y actitud proactiva.",
  },
  {
    path: "/proyectos",
    title: "Proyectos | Ricardo Genaro",
    description:
      "Proyectos de Ricardo Genaro: _genaro_space, _quena, _workfast y más, con su rol, arquitectura, tecnologías y enlaces a las demos.",
  },
  {
    path: "/contactame",
    title: "Contáctame | Ricardo Genaro",
    description:
      "Contacta con Ricardo Genaro, Tech Lead Backend Developer Specialist, mediante el formulario, por correo, WhatsApp, LinkedIn o Instagram.",
  },
];

const NOT_FOUND_META = {
  title: "Página no encontrada | Ricardo Genaro",
  description:
    "La página solicitada no existe en el portafolio de Ricardo Genaro.",
};

const setHeadElement = (selector, tagName, attributes) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(tagName);
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) =>
    element.setAttribute(name, value)
  );
};

const removeHeadElement = (selector) =>
  document.head.querySelector(selector)?.remove();

export const usePageMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGES_META.find(({ path }) => matchPath(path, pathname));
    const { title, description } = page || NOT_FOUND_META;

    document.title = title;
    setHeadElement('meta[name="description"]', "meta", {
      name: "description",
      content: description,
    });

    if (page) {
      setHeadElement('link[rel="canonical"]', "link", {
        rel: "canonical",
        href: `${SITE_URL}${page.path}`,
      });
      removeHeadElement('meta[name="robots"]');
    } else {
      setHeadElement('meta[name="robots"]', "meta", {
        name: "robots",
        content: "noindex",
      });
      removeHeadElement('link[rel="canonical"]');
    }
  }, [pathname]);
};
