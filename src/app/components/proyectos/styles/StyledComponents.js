import styled, { css } from "styled-components";
import { device } from "app/shared/styles/Breakpoints";
import { pressable } from "app/shared/styles/pressable";

/* La página se compone sobre la cuadrícula de líneas del editor: los altos y
   separaciones son múltiplos de una línea para cuadrar con la numeración */
const line = (count) => `calc(${count} * var(--line-height-work-station))`;

export const ContainerProyectos = styled.div`
  max-width: 1100px;
  width: 100%;
`;

export const WorkspaceHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 16px;
`;

/* Recibe el foco por código al navegar, nunca con Tab: no necesita anillo */
export const WorkspaceTitle = styled.h1`
  color: var(--secondary-color-white);
  overflow-wrap: anywhere;
  outline: none;

  && {
    font-size: var(--size-subheadline);
    line-height: ${line(2)};
  }
`;

export const WorkspaceCount = styled.span`
  color: var(--secondary-color-gray);

  && {
    font-size: var(--size-code);
  }
`;

const focusRing = css`
  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }
`;

/* Filtros: panel lateral en escritorio, fila superior cuando este se pliega */
export const FiltersPanel = styled.div`
  @media ${device.tabletM} {
    display: none;
  }
`;

export const QuickFiltersBar = styled.div`
  display: none;

  @media ${device.tabletM} {
    display: flex;
    gap: 8px;
    padding: 12px 0;
  }

  /* Cinco filtros y "Restablecer" completan dos filas de tres */
  @media ${device.tabletS} {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    max-width: 480px;
  }
`;

export const QuickFilterButton = styled.button`
  min-height: 44px;
  padding: 0 14px;
  background: var(--button-gray);
  border: 1px solid transparent;
  border-radius: 8px;
  color: var(--secondary-color-silver);
  ${focusRing}
  ${pressable}

  && {
    font-size: var(--size-code);
  }

  @media ${device.tabletS} {
    padding: 0;
  }

  &[aria-pressed="true"] {
    background: var(--primary-color-blue-active);
    border-color: var(--accent-color-orange);
    color: var(--accent-color-orange);
  }

  @media (hover: hover) and (pointer: fine) {
    &:not([aria-pressed="true"]):hover {
      background: var(--button-gray-hover);
      color: var(--secondary-color-white);
    }
  }
`;

export const ResetFiltersButton = styled.button`
  min-height: 44px;
  justify-self: start;
  background: transparent;
  color: var(--secondary-color-gray);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
  ${focusRing}
  ${pressable}

  ${QuickFiltersBar} & {
    justify-self: center;
    font-size: var(--size-code);
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--secondary-color-white);
    }
  }
`;

export const ProjectsSection = styled.section`
  margin-top: ${line(1)};
`;

export const SectionHeading = styled.h2`
  color: var(--secondary-color-gray);

  && {
    font-size: var(--size-code);
    font-weight: 400;
  }
`;

export const EmptyProjectsState = styled.p`
  margin-top: ${line(1)};
  color: var(--secondary-color-silver);
`;

/* Las dos variantes comparten columnas para que todo quede alineado */
export const ProjectRow = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  column-gap: 40px;
  padding: ${line(1)} 0;
  border-top: 1px solid var(--lines-color);
  /* El borde no debe desplazar las líneas */
  margin-top: -1px;
  cursor: pointer;

  @media ${device.laptopS} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ProjectMedia = styled.div`
  grid-area: 1 / 2;
  height: ${line(12)};

  @media ${device.laptopS} {
    grid-area: auto;
    height: ${line(16)};
    margin-bottom: ${line(1)};
  }

  @media ${device.mobileL} {
    height: ${line(8)};
  }
`;

export const ProjectText = styled.div`
  min-width: 0;
`;

export const ProjectTitle = styled.h3`
  color: var(--secondary-color-white);
  overflow-wrap: anywhere;

  && {
    font-size: var(--size-title);
  }
`;

export const ProjectType = styled.p`
  color: var(--secondary-color-gray);

  && {
    font-size: var(--size-code);
  }
`;

export const ProjectDescription = styled.p`
  color: var(--secondary-color-silver);
`;

/* Con $spaced se separa una línea de la descripción */
export const ProjectTech = styled.p`
  margin-top: ${(props) => (props.$spaced ? line(1) : 0)};
  color: var(--secondary-color-gray);

  && {
    font-size: var(--size-code);
  }
`;

export const ProjectActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 24px;

  @media ${device.tabletM} {
    row-gap: 12px;
    margin-top: 12px;
  }
`;

export const ProjectAction = styled.button`
  display: inline-flex;
  align-items: center;
  background: transparent;
  color: var(--secondary-color-white);
  text-decoration: underline;
  text-decoration-color: var(--secondary-color-gray);
  text-underline-offset: 6px;
  cursor: pointer;
  ${focusRing}
  ${pressable}

  && {
    font-size: var(--size-code);
    line-height: var(--line-height-work-station);
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--accent-color-orange);
      text-decoration-color: currentColor;
    }
  }

  @media ${device.tabletM} {
    min-height: 44px;
  }
`;

export const UnavailableAction = styled(ProjectAction).attrs({ as: "span" })`
  && {
    color: var(--secondary-color-gray);
    text-decoration: none;
    cursor: default;
    transform: none;
  }
`;

export const SectionExplorerProyectos = styled.div`
  display: grid;
  gap: 10px;
  span {
    -ms-word-break: break-word;
    word-break: break-word;
    -ms-hyphens: auto;
    -moz-hyphens: auto;
    -webkit-hyphens: auto;
    hyphens: auto;
    &.section_explorer-flex {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    &.check-label-filter {
      .check-filter,
      .label-filter {
        display: flex;
        align-items: center;
        cursor: pointer;
        gap: 8px;
      }
      @media (hover: hover) and (pointer: fine) {
        &:hover {
          color: var(--secondary-color-gray-hover-item);
          .cbx {
            border-color: var(--secondary-color-gray-hover-item);
          }
        }
      }
    }
  }

  ul {
    padding-left: 18px;
    display: grid;
    gap: 5px;

    li {
      display: flex;
      justify-content: flex-start;
    }
  }
`;

/* Archivo de un proyecto */
export const ProjectFileContainer = styled.article`
  max-width: 800px;
`;

export const FileSummary = styled(ProjectDescription)`
  margin-top: ${line(1)};
`;

export const FileSection = styled.section`
  margin-top: ${line(1)};
`;

const flowGap = "40px";

/* Las filas compartidas mantienen los detalles a la misma altura aunque un
   nombre ocupe dos líneas */
export const FlowSteps = styled.ol`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  grid-template-rows: auto auto;
  column-gap: ${flowGap};
  margin-top: ${line(1)};
  list-style: none;

  li {
    position: relative;
    display: grid;
    grid-row: span 2;
    grid-template-rows: subgrid;
    border-top: 1px solid var(--secondary-color-gray);
    /* El borde no debe desplazar las líneas */
    margin-top: -1px;
  }

  strong {
    color: var(--secondary-color-white);
    font-weight: 600;
  }

  li > span {
    color: var(--secondary-color-gray);
    font-size: var(--size-code);
  }

  /* Con el panel lateral abierto no caben cuatro pasos en fila */
  @media ${device.laptopS} {
    display: block;

    li {
      display: block;
    }

    strong,
    li > span {
      display: block;
    }
  }
`;

export const FlowArrow = styled.span`
  position: absolute;
  top: 0;
  left: 100%;
  width: ${flowGap};
  text-align: center;

  &&& {
    color: var(--accent-color-orange);
    font-size: var(--size-body);
  }

  &::before {
    content: "→";
  }

  @media ${device.laptopS} {
    position: static;
    width: auto;
    text-align: left;

    &::before {
      content: "↓";
    }
  }
`;

export const Decision = styled.p`
  color: var(--secondary-color-silver);

  & + & {
    margin-top: ${line(1)};
  }

  strong {
    color: var(--secondary-color-white);
    font-weight: 600;
  }
`;

/* El alto se limita por el ancho, así la captura no se deforma */
export const ProjectScreenshot = styled.img`
  display: block;
  width: min(100%, calc(${line(16)} * ${(props) => props.$ratio}));
  height: auto;
  margin-top: ${line(1)};
  border: 1px solid var(--lines-color);
`;

export const FileFooter = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  column-gap: 24px;
  margin-top: ${line(1)};

  /* El subrayado continúa bajo el espacio que separa la flecha */
  a {
    white-space: pre;
  }

  a > span {
    font-size: inherit;
  }
`;

/* Para cambiar de archivo cuando el panel lateral se pliega */
export const MobileFilesBar = styled.nav`
  display: none;

  @media ${device.tabletM} {
    display: block;
  }

  /* La barra de desplazamiento restaría alto táctil a las pestañas */
  > div::-webkit-scrollbar {
    display: none;
  }
`;

/* Sustituye a la barra de pestañas donde esta se oculta */
export const BackLink = styled(ProjectAction)`
  display: none;

  @media ${device.tabletM} {
    display: inline-flex;
    min-height: ${line(2)};
    white-space: pre;
  }

  > span {
    font-size: inherit;
  }
`;
