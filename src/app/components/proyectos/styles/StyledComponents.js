import styled, { keyframes } from "styled-components";
import { device } from "app/shared/styles/Breakpoints";

const UI_FONT =
  '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const CODE_FONT = '"Fira Code", monospace';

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

export const ContainerProyectos = styled.div`
  max-width: 1480px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 18px;
  margin: 0 auto;
  padding: clamp(6px, 0.9vw, 14px) clamp(20px, 3vw, 44px)
    clamp(24px, 3vw, 44px);

  @media ${device.mobileL} {
    gap: 18px;
    padding: 14px 16px 20px;
  }
`;

/* Workspace Header & Quick Filters */
export const WorkspaceHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(130, 170, 255, 0.12);
`;

export const WorkspaceHeaderTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 12px;
`;

export const WorkspaceTitleGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 12px;
`;

export const WorkspaceTitle = styled.h1`
  font-family: ${UI_FONT};
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #e5e9f0;
  margin: 0;
  && {
    font-size: clamp(1.75rem, 2.1vw, 2rem);
    line-height: 1.18;
  }
`;

export const WorkspaceCount = styled.span`
  &,
  & * {
    font-family: ${CODE_FONT};
  }
  color: #8da0b3;
  padding: 3px 10px;
  border-radius: 6px;
  background: rgba(130, 170, 255, 0.08);
  white-space: nowrap;
  &&,
  && * {
    font-size: 0.8rem;
    line-height: 1.35;
  }
`;

export const ResetFiltersButton = styled.button`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  font-weight: 500;
  color: #fea55f;
  background: rgba(254, 165, 95, 0.1);
  border: 1px solid rgba(254, 165, 95, 0.28);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 180ms ease, border-color 180ms ease,
    transform 100ms ease-out;
  &&,
  && * {
    font-size: 0.8rem;
    line-height: 1.3;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background: rgba(254, 165, 95, 0.18);
      border-color: rgba(254, 165, 95, 0.48);
    }
  }

  &:active {
    transform: scale(0.97);
    transition: transform 100ms ease-out;
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 180ms ease, border-color 180ms ease;
    &:active {
      transform: none;
    }
  }
`;

export const QuickFiltersBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  flex-wrap: balance;
  align-items: center;
  gap: 6px;
`;

export const QuickFilterChip = styled.button`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  background: ${(props) =>
    props.$active ? "rgba(130, 170, 255, 0.24)" : "rgba(6, 28, 48, 0.5)"};
  color: ${(props) => (props.$active ? "#ffffff" : "#c8d6e5")};
  border: 1px solid
    ${(props) => (props.$active ? "#82aaff" : "rgba(130, 170, 255, 0.28)")};
  /* Engrosa el borde del seleccionado sin mover los demás chips */
  box-shadow: ${(props) =>
    props.$active ? "inset 0 0 0 1px #82aaff" : "none"};
  transition: background-color 180ms ease, border-color 180ms ease,
    color 180ms ease, box-shadow 180ms ease, transform 100ms ease-out;
  &&,
  && * {
    font-size: 0.8rem;
    line-height: 1.25;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background: ${(props) =>
        props.$active
          ? "rgba(130, 170, 255, 0.32)"
          : "rgba(130, 170, 255, 0.12)"};
      border-color: ${(props) =>
        props.$active ? "#82aaff" : "rgba(130, 170, 255, 0.5)"};
      color: #ffffff;
    }
  }

  &:active {
    transform: scale(0.97);
    transition: transform 100ms ease-out;
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 180ms ease, border-color 180ms ease,
      color 180ms ease, box-shadow 180ms ease;
    &:active {
      transform: none;
    }
  }
`;

export const ProjectsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
`;

export const SectionHeading = styled.h2`
  font-family: ${CODE_FONT};
  font-weight: 500;
  color: var(--accent-color-green);
  display: flex;
  align-items: center;
  gap: 12px;
  letter-spacing: 0.02em;
  && {
    font-size: 0.9rem;
    line-height: 1.3;
  }

  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: rgba(130, 170, 255, 0.12);
  }
`;

export const FeaturedProjectsGrid = styled.div`
  display: grid;
  width: 100%;
  gap: 24px;
  grid-auto-rows: 1fr;
  grid-template-columns: ${(props) =>
    props.$single ? "1fr" : "repeat(2, minmax(0, 1fr))"};

  @media ${device.tabletL} {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const AdaptiveProjectsGrid = styled.div`
  display: grid;
  width: 100%;
  gap: 24px;
  grid-auto-rows: 1fr;
  grid-template-columns: ${(props) =>
    props.$columns === 1
      ? "1fr"
      : props.$columns === 2
      ? "repeat(2, minmax(0, 1fr))"
      : "repeat(3, minmax(0, 1fr))"};

  @media (max-width: 1200px) {
    grid-template-columns: ${(props) =>
      props.$columns === 1 ? "1fr" : "repeat(2, minmax(0, 1fr))"};
  }

  @media ${device.tabletS} {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const EmptyProjectsState = styled.div`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  width: 100%;
  padding: 48px 24px;
  text-align: center;
  border-radius: var(--border-radius-card);
  border: 1px dashed rgba(130, 170, 255, 0.22);
  background: #061c30;
  color: #c8d6e5;
  && {
    font-size: 0.95rem;
    line-height: 1.5;
  }
`;

export const ContainerCardProyecto = styled.article`
  width: 100%;
  height: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

export const CardMedia = styled.div`
  aspect-ratio: 16 / 10;
  width: 100%;
  position: relative;
  overflow: hidden;
  background: #041525;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(130, 170, 255, 0.12);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1);

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  @media ${device.tabletM} {
    max-height: 240px;
  }

  ${(props) =>
    props.$isSpotlight
      ? `
    height: 100%;
    min-height: 260px;
    border-bottom: none;
    border-right: 1px solid rgba(130, 170, 255, 0.12);

    @media ${device.tabletL} {
      height: auto;
      min-height: 0;
      border-right: none;
      border-bottom: 1px solid rgba(130, 170, 255, 0.12);
    }
  `
      : ""}
`;

export const CardModelStyle = styled.div`
  display: ${(props) => (props.$isSpotlight ? "grid" : "flex")};
  ${(props) =>
    props.$isSpotlight
      ? "grid-template-columns: 1.05fr 1.2fr;"
      : "flex-direction: column;"}
  border-radius: var(--border-radius-card);
  overflow: hidden;
  border: 1px solid
    ${(props) =>
      props.$featured
        ? "rgba(254, 165, 95, 0.34)"
        : "rgba(130, 170, 255, 0.14)"};
  background: #061c30;
  position: relative;
  height: 100%;
  width: 100%;
  min-width: 0;
  cursor: pointer;
  transition: background-color 200ms ease, border-color 200ms ease;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background: #0a253d;
      border-color: ${(props) =>
        props.$featured
          ? "rgba(254, 165, 95, 0.62)"
          : "rgba(130, 170, 255, 0.38)"};

      ${CardMedia} img {
        transform: scale(1.02);
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    @media (hover: hover) and (pointer: fine) {
      &:hover ${CardMedia} img {
        transform: none;
      }
    }
  }

  @media ${device.tabletL} {
    ${(props) =>
      props.$isSpotlight
        ? `
      grid-template-columns: 1fr;
    `
        : ""}
  }
`;

export const CardContentCol = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  height: 100%;
`;

export const CardBody = styled.div`
  padding: ${(props) =>
    props.$isSpotlight ? "18px 22px 14px" : "14px 18px 12px"};
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;

  @media ${device.mobileL} {
    padding: 14px 16px 12px;
  }
`;

export const CardMeta = styled.div`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 6px;
  color: #8da0b3;
  min-width: 0;
  &&,
  && * {
    font-size: 0.76rem;
    line-height: 1.35;
  }
`;

export const CardMetaFeatured = styled.span`
  color: #fea55f;
  font-weight: 600;
`;

export const CardMetaSeparator = styled.span`
  color: var(--secondary-color-gray);
`;

export const CardTitle = styled.h3`
  font-family: ${CODE_FONT};
  color: #82aaff;
  font-weight: 600;
  letter-spacing: -0.015em;
  word-break: break-word;
  margin: 0;
  &&,
  && * {
    font-size: ${(props) =>
      props.$featured || props.$isSpotlight ? "1.22rem" : "1.08rem"};
    line-height: 1.3;
  }
`;

export const CardDescription = styled.p`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  color: #c8d6e5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  line-clamp: 3;
  overflow: hidden;
  margin: 0;
  &&,
  && * {
    font-size: 0.9rem;
    line-height: 1.58;
  }
`;

export const TechPillsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin-top: auto;
  padding-top: 4px;
`;

export const TechPill = styled.span`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 6px;
  background: rgba(130, 170, 255, 0.08);
  color: #d6deeb;
  white-space: nowrap;
  &&,
  && * {
    font-size: 0.76rem;
    line-height: 1.25;
  }
`;

export const TechChipIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${(props) => props.$color || "#82aaff"};
`;

export const TechMorePill = styled.span`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 6px;
  background: rgba(130, 170, 255, 0.06);
  color: #8da0b3;
  &&,
  && * {
    font-size: 0.76rem;
    line-height: 1.25;
  }
`;

export const CardFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 18px;
  box-sizing: border-box;
  border-top: 1px solid rgba(130, 170, 255, 0.1);
  background: rgba(4, 20, 36, 0.45);
  margin-top: auto;

  @media ${device.mobileL} {
    padding: 10px 16px;
  }
`;

export const DetailsButton = styled.button`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  flex: 1;
  min-width: 112px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 8px;
  font-weight: 500;
  background: #17324f;
  color: #e5e9f0;
  border: 1px solid rgba(130, 170, 255, 0.18);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 180ms ease, border-color 180ms ease,
    transform 100ms ease-out;
  &&,
  && * {
    font-size: 0.82rem;
    line-height: 1.25;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background: #1f4268;
      border-color: rgba(130, 170, 255, 0.36);
    }
  }

  &:active {
    transform: scale(0.97);
    transition: transform 100ms ease-out;
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 180ms ease, border-color 180ms ease;
    &:active {
      transform: none;
    }
  }
`;

export const ActionLinkButton = styled.button`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  flex: 1;
  min-width: 112px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 8px;
  font-weight: 500;
  background: rgba(130, 170, 255, 0.08);
  color: #d6deeb;
  border: 1px solid rgba(130, 170, 255, 0.14);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background-color 180ms ease, border-color 180ms ease,
    color 180ms ease, transform 100ms ease-out;
  &&,
  && * {
    font-size: 0.82rem;
    line-height: 1.25;
  }

  span {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @media (hover: hover) and (pointer: fine) {
    &:not(.disabled):not(:disabled):hover {
      background: rgba(130, 170, 255, 0.16);
      border-color: rgba(130, 170, 255, 0.34);
      color: #e5e9f0;
    }
  }

  &:not(.disabled):not(:disabled):active {
    transform: scale(0.97);
    transition: transform 100ms ease-out;
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 180ms ease, border-color 180ms ease,
      color 180ms ease;
    &:not(.disabled):not(:disabled):active {
      transform: none;
    }
  }
`;

export const GithubIconLink = styled.a`
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: rgba(130, 170, 255, 0.08);
  color: #d6deeb;
  border: 1px solid rgba(130, 170, 255, 0.14);
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease,
    color 180ms ease, transform 100ms ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:not(.disabled):not(:disabled):hover {
      background: rgba(130, 170, 255, 0.16);
      color: #82aaff;
      border-color: rgba(130, 170, 255, 0.36);
    }
  }

  &:not(.disabled):not(:disabled):active {
    transform: scale(0.97);
    transition: transform 100ms ease-out;
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 180ms ease, border-color 180ms ease,
      color 180ms ease;
    &:not(.disabled):not(:disabled):active {
      transform: none;
    }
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

export const ContentProyectos = styled.div`
  display: grid;
  > section {
    outline: var(--outline);
  }

  @media ${device.laptopS} {
    grid-template-columns: 1fr;
  }
`;

/* Modal de Detalles del Proyecto */
export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(1, 8, 14, 0.82);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overscroll-behavior: contain;
  animation: ${modalFadeIn} 0.18s ease-out;

  @media ${device.mobileL} {
    padding: 10px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @media (prefers-reduced-transparency: reduce) {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(1, 8, 14, 0.96);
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
  border-radius: var(--border-radius-card);
  border: 1px solid rgba(130, 170, 255, 0.24);
  background: #061c30;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
  animation: ${modalSlideUp} 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  outline: none;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ModalTopBar = styled.div`
  height: 44px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #041525;
  border-bottom: 1px solid rgba(130, 170, 255, 0.12);
  flex-shrink: 0;
`;

export const ModalPath = styled.span`
  font-family: ${CODE_FONT};
  font-size: 0.82rem;
  color: #8da0b3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ModalCloseButton = styled.button`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: transparent;
  color: #8da0b3;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease,
    transform 100ms ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background: rgba(130, 170, 255, 0.12);
      color: #e5e9f0;
    }
  }

  &:active {
    transform: scale(0.95);
    transition: transform 100ms ease-out;
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 160ms ease, color 160ms ease;
    &:active {
      transform: none;
    }
  }
`;

export const ModalScrollBody = styled.div`
  padding: 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 20px;
  outline: none;

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: -2px;
  }

  @media ${device.mobileL} {
    padding: 16px;
    gap: 16px;
  }
`;

export const ModalMediaFrame = styled.div`
  aspect-ratio: 16 / 10;
  max-height: 340px;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(130, 170, 255, 0.14);
  background: #041525;
  flex-shrink: 0;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ModalTitle = styled.h2`
  font-family: ${CODE_FONT};
  color: #82aaff;
  font-size: 1.35rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
  word-break: break-word;
  margin: 0;
`;

export const ModalDescription = styled.p`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  font-size: 0.94rem;
  line-height: 1.65;
  color: #d6deeb;
  margin: 0;
`;

export const ModalSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid rgba(130, 170, 255, 0.12);
  background: rgba(1, 22, 39, 0.65);
`;

export const ModalSectionTitle = styled.h3`
  font-family: ${CODE_FONT};
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-color-orange);
  letter-spacing: 0.02em;
  margin: 0;
`;

export const ModalMetadataGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media ${device.tabletS} {
    grid-template-columns: 1fr;
  }
`;

export const ModalMetadataCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 6px;
  background: rgba(6, 28, 48, 0.72);
  border: 1px solid rgba(130, 170, 255, 0.1);
`;

export const ModalMetadataKey = styled.span`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #8da0b3;
`;

export const ModalMetadataVal = styled.span`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  font-size: 0.86rem;
  color: #e5e9f0;
  font-weight: 500;
  line-height: 1.4;
`;

export const ModalTechGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const ModalActionsBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid rgba(130, 170, 255, 0.12);

  @media ${device.mobileL} {
    flex-direction: column;
  }
`;

export const ModalActionLink = styled.button`
  &,
  & * {
    font-family: ${UI_FONT};
  }
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 500;
  background: rgba(130, 170, 255, 0.1);
  color: #e5e9f0;
  border: 1px solid rgba(130, 170, 255, 0.18);
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease,
    transform 100ms ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:not(.disabled):not(:disabled):hover {
      background: rgba(130, 170, 255, 0.2);
      border-color: rgba(130, 170, 255, 0.42);
    }
  }

  &:not(.disabled):not(:disabled):active {
    transform: scale(0.97);
    transition: transform 100ms ease-out;
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 180ms ease, border-color 180ms ease;
    &:not(.disabled):not(:disabled):active {
      transform: none;
    }
  }
`;
