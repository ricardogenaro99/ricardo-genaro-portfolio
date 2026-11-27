import React from "react";
import { FaAws } from "react-icons/fa";
import {
  SiAngular,
  SiAstro,
  SiCss,
  SiHono,
  SiHtml5,
  SiNodedotjs,
  SiObsidian,
  SiPostgresql,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTurborepo,
  SiTypescript,
  SiVercel,
  SiVuedotjs,
  SiZod,
} from "react-icons/si";

export const AstroIcon = SiAstro;
export const ObsidianIcon = SiObsidian;

const iconMap = {
  react: SiReact,
  angular: SiAngular,
  html: SiHtml5,
  css: SiCss,
  vue: SiVuedotjs,
  aws: FaAws,
  node: SiNodedotjs,
  springBoot: SiSpringboot,
  astro: SiAstro,
  obsidian: SiObsidian,
  hono: SiHono,
  postgresql: SiPostgresql,
  vercel: SiVercel,
  turborepo: SiTurborepo,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  zod: SiZod,
};

const TechIcon = ({ name, ...props }) => {
  const IconComponent = iconMap[name];
  if (!IconComponent) return null;
  return <IconComponent {...props} />;
};

export default TechIcon;
