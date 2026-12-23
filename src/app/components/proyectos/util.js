import { ICONS_TECH_MAP } from "app/shared/utils/globalConsts";

export const getProjectPath = ({ slug }) => `/proyectos/${slug}`;

export const getProjectFileName = ({ name }) => `${name}.md`;

export const getTechNames = (tags = []) =>
  tags.map((tag) => ICONS_TECH_MAP[tag]?.label || tag).join(", ");
