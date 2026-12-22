import styled, { css, keyframes } from "styled-components";
import { device } from "app/shared/styles/Breakpoints";

const modalFadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const modalSlideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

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

export const WorkspaceTitle = styled.h1`
  color: var(--secondary-color-white);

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
    flex-wrap: wrap;
    gap: 12px 20px;
    padding-bottom: 12px;
  }
`;

const filterButton = css`
  min-height: 44px;
  background: transparent;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
  ${focusRing}
`;

export const QuickFilterButton = styled.button`
  ${filterButton}
  color: var(--secondary-color-silver);
  text-decoration-color: transparent;

  &[aria-pressed="true"] {
    color: var(--accent-color-orange);
    text-decoration-color: currentColor;
    text-decoration-thickness: 2px;
  }

  @media (hover: hover) and (pointer: fine) {
    &:not([aria-pressed="true"]):hover {
      color: var(--secondary-color-white);
      text-decoration-color: var(--secondary-color-gray);
    }
  }
`;

export const ResetFiltersButton = styled.button`
  ${filterButton}
  justify-self: start;
  color: var(--secondary-color-gray);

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
  &&,
  &&:hover {
    color: var(--secondary-color-gray);
    text-decoration: none;
    cursor: default;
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

/* Modal de Detalles del Proyecto */
export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(1, 8, 14, 0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overscroll-behavior: contain;
  animation: ${modalFadeIn} 0.18s ease-out;

  @media ${device.mobileL} {
    padding: 12px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ModalDialog = styled.div`
  width: 100%;
  max-width: 780px;
  max-height: 90vh;
  max-height: 90dvh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--lines-color);
  background: var(--primary-color-blue);
  animation: ${modalSlideUp} 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  outline: none;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ModalTopBar = styled.div`
  height: 44px;
  padding-left: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid var(--lines-color);
  flex-shrink: 0;

  @media ${device.mobileL} {
    padding-left: 16px;
  }
`;

export const ModalPath = styled.span`
  font-size: var(--size-code);
  color: var(--secondary-color-gray);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ModalCloseButton = styled.button`
  width: 44px;
  height: 100%;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--secondary-color-gray);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--secondary-color-white);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: -2px;
  }
`;

export const ModalScrollBody = styled.div`
  padding: 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
  line-height: var(--line-height-work-station);

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: -2px;
  }

  @media ${device.mobileL} {
    padding: 16px;
  }
`;

export const ModalMedia = styled.div`
  /* Altura definida: con aspect-ratio + max-height, Safari desborda la imagen (height: 100%). */
  height: min(340px, 52vw);
  width: 100%;
  margin-bottom: 24px;
`;

export const ModalTitle = styled.h2`
  color: var(--secondary-color-white);
  font-size: var(--size-title);
  overflow-wrap: anywhere;
`;

export const ModalDescription = styled.p`
  color: var(--secondary-color-silver);
`;

export const ModalData = styled.dl`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  column-gap: 16px;
  margin: 24px 0 12px;
  font-size: var(--size-code);

  dt {
    color: var(--secondary-color-gray);
  }

  dd {
    color: var(--secondary-color-silver);
  }

  @media ${device.mobileL} {
    grid-template-columns: minmax(0, 1fr);

    dd {
      margin-bottom: 8px;
    }
  }
`;
