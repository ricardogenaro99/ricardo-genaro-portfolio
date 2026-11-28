import styled, { keyframes } from "styled-components";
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

export const ContainerProyectos = styled.div`
  max-width: 1240px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 36px;
  margin: 0 auto;
  padding: var(--padding-global);
`;

export const ProjectsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 100%;
`;

export const SectionHeading = styled.h2`
  font-family: "Fira Code", monospace;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--accent-color-green);
  display: flex;
  align-items: center;
  gap: 12px;
  letter-spacing: 0.3px;
  && {
    line-height: 1.3;
  }

  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--lines-color);
  }
`;

export const FeaturedProjectsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
`;

export const EmptyProjectsState = styled.div`
  width: 100%;
  padding: 48px 24px;
  text-align: center;
  border-radius: var(--border-radius-card);
  border: 1px dashed var(--lines-color);
  background: rgba(1, 17, 31, 0.55);
  color: var(--secondary-color-gray-hover-item);
  font-size: 0.95rem;
`;

export const ContainerCardProyecto = styled.article`
  max-width: ${(props) => props.$maxWidth || "100%"};
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-self: center;
`;

export const BrowserViewport = styled.div`
  aspect-ratio: 16 / 10;
  width: 100%;
  position: relative;
  overflow: hidden;
  background: var(--primary-color-blue);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(
      to bottom,
      transparent 58%,
      var(--primary-color-blue-active) 100%
    );
    z-index: 3;
  }
`;

export const BrowserFrame = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background: #010c17;
  border-bottom: 1px solid var(--lines-color);
  flex-shrink: 0;

  ${(props) =>
    props.$featured
      ? `
    height: 100%;
    border-bottom: none;
    border-right: 1px solid var(--lines-color);

    ${BrowserViewport} {
      flex: 1;
    }

    @media ${device.tabletL} {
      height: auto;
      border-right: none;
      border-bottom: 1px solid var(--lines-color);

      ${BrowserViewport} {
        flex: none;
      }
    }
  `
      : ""}
`;

export const BrowserTopBar = styled.div`
  height: 26px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(1, 14, 26, 0.96);
  border-bottom: 1px solid var(--lines-color);
  flex-shrink: 0;
`;

export const WindowDots = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
`;

export const WindowDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${(props) => props.$dotColor || "var(--secondary-color-gray)"};
  opacity: 0.78;
`;

export const BrowserPath = styled.span`
  font-size: 0.72rem;
  color: var(--secondary-color-gray);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
  && {
    line-height: 1.2;
  }
`;

export const CardModelStyle = styled.div`
  display: ${(props) => (props.$featured ? "grid" : "flex")};
  ${(props) =>
    props.$featured
      ? "grid-template-columns: 1.05fr 1.25fr;"
      : "flex-direction: column;"}
  border-radius: var(--border-radius-card);
  overflow: hidden;
  border: 1px solid
    ${(props) =>
      props.$featured ? "rgba(91, 105, 214, 0.35)" : "var(--lines-color)"};
  background: var(--primary-color-blue-active);
  position: relative;
  height: 100%;
  width: 100%;
  cursor: pointer;
  transition: border-color 0.2s ease,
    box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    border-color: rgba(91, 105, 214, 0.6);
    box-shadow: 0 14px 32px -10px rgba(0, 0, 0, 0.58),
      0 0 18px rgba(77, 91, 206, 0.16);
    transform: translateY(-3px);

    ${BrowserViewport} img {
      transform: scale(1.025);
    }
  }

  @media ${device.tabletL} {
    ${(props) =>
      props.$featured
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
  padding: ${(props) => (props.$featured ? "22px 24px 18px" : "18px 20px 16px")};
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  min-width: 0;

  @media ${device.mobileL} {
    padding: 16px;
  }
`;

export const CardHeaderRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const CardTitleGroup = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
`;

export const CardTitle = styled.h3`
  color: var(--secondary-color-purple);
  font-size: ${(props) => (props.$featured ? "1.18rem" : "1.02rem")};
  font-weight: 600;
  word-break: break-word;
  && {
    line-height: 1.3;
  }
`;

export const FeaturedBadge = styled.span`
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  padding: 2px 8px;
  border-radius: 999px;
  color: var(--accent-color-orange);
  background: rgba(254, 165, 95, 0.12);
  border: 1px solid rgba(254, 165, 95, 0.35);
  text-transform: uppercase;
  white-space: nowrap;
  && {
    line-height: 1.35;
  }
`;

export const CategoryPill = styled.span`
  font-size: 0.72rem;
  color: var(--accent-color-green);
  background: rgba(67, 217, 173, 0.08);
  border: 1px solid rgba(67, 217, 173, 0.22);
  padding: 2px 9px;
  border-radius: 999px;
  white-space: nowrap;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  && {
    line-height: 1.35;
  }
`;

export const CardDescription = styled.p`
  font-size: 0.86rem;
  color: var(--secondary-color-gray-hover-item);
  font-family: "Fira Code", monospace;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0;
  && {
    line-height: 1.55;
  }
`;

export const TechPillsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 4px;
`;

export const TechPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px 3px 4px;
  border-radius: 6px;
  background: rgba(1, 22, 39, 0.78);
  border: 1px solid
    ${(props) =>
      props.$accentColor ? `${props.$accentColor}40` : "var(--lines-color)"};
  font-size: 0.74rem;
  color: var(--secondary-color-white);
  white-space: nowrap;
  && {
    line-height: 1.2;
  }
`;

export const TechPillIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 4px;
  flex-shrink: 0;
  background: ${(props) => props.$bgColor || "var(--button-gray)"};
  color: ${(props) => props.$iconColor || "#ffffff"};
`;

export const TechMorePill = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 6px;
  background: rgba(96, 123, 150, 0.14);
  border: 1px solid var(--lines-color);
  font-size: 0.74rem;
  color: var(--secondary-color-gray-hover-item);
  && {
    line-height: 1.2;
  }
`;

export const CardFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 12px 20px;
  box-sizing: border-box;
  border-top: 1px solid var(--lines-color);
  background: rgba(1, 18, 33, 0.65);
  margin-top: auto;

  @media ${device.mobileL} {
    flex-wrap: wrap;
    padding: 12px 16px;
  }
`;

export const DetailsButton = styled.button`
  flex: 1;
  min-width: 112px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 500;
  background: rgba(91, 105, 214, 0.16);
  color: var(--secondary-color-white);
  border: 1px solid rgba(91, 105, 214, 0.42);
  cursor: pointer;
  white-space: nowrap;
  && {
    line-height: 1.2;
  }

  &:hover {
    background: rgba(91, 105, 214, 0.28);
    border-color: var(--secondary-color-purple);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }
`;

export const ActionLinkButton = styled.button`
  flex: 1;
  min-width: 112px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 500;
  background: var(--button-gray);
  color: var(--secondary-color-white);
  border: 1px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  && {
    line-height: 1.2;
  }

  span {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &:not(.disabled):hover {
    background: var(--button-gray-hover);
    border-color: rgba(255, 255, 255, 0.1);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }
`;

export const GithubIconLink = styled.a`
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--button-gray);
  color: var(--secondary-color-white);
  border: 1px solid transparent;
  cursor: pointer;

  &:not(.disabled):hover {
    background: var(--button-gray-hover);
    color: var(--accent-color-orange);
    border-color: rgba(254, 165, 95, 0.35);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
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
      &:hover {
        color: var(--secondary-color-gray-hover-item);
        .cbx {
          border-color: var(--secondary-color-gray-hover-item);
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
  animation: ${modalFadeIn} 0.18s ease-out;

  @media ${device.mobileL} {
    padding: 10px;
  }
`;

export const ModalDialog = styled.div`
  width: 100%;
  max-width: 780px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--border-radius-card);
  border: 1px solid rgba(91, 105, 214, 0.42);
  background: var(--primary-color-blue);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.68),
    0 0 30px rgba(77, 91, 206, 0.18);
  animation: ${modalSlideUp} 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  outline: none;
`;

export const ModalTopBar = styled.div`
  height: 42px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #010c17;
  border-bottom: 1px solid var(--lines-color);
  flex-shrink: 0;
`;

export const ModalTopMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`;

export const ModalPath = styled.span`
  font-size: 0.8rem;
  color: var(--secondary-color-gray-hover-item);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ModalCloseButton = styled.button`
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: transparent;
  color: var(--secondary-color-gray-hover-item);
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: var(--secondary-color-white);
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }
`;

export const ModalScrollBody = styled.div`
  padding: 24px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media ${device.mobileL} {
    padding: 16px;
    gap: 16px;
  }
`;

export const ModalMediaFrame = styled.div`
  aspect-ratio: 16 / 10;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--lines-color);
  background: #010c17;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

export const ModalTitle = styled.h2`
  color: var(--secondary-color-purple);
  font-size: 1.35rem;
  font-weight: 600;
  line-height: 1.3;
  word-break: break-word;
`;

export const ModalDescription = styled.p`
  font-size: 0.92rem;
  line-height: 1.65;
  color: var(--secondary-color-white);
  margin: 0;
`;

export const ModalSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid var(--lines-color);
  background: rgba(1, 17, 31, 0.65);
`;

export const ModalSectionTitle = styled.h3`
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-color-orange);
  letter-spacing: 0.3px;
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
  background: rgba(1, 22, 39, 0.72);
  border: 1px solid var(--lines-color);
`;

export const ModalMetadataKey = styled.span`
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--secondary-color-gray);
`;

export const ModalMetadataVal = styled.span`
  font-size: 0.84rem;
  color: var(--secondary-color-white);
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
  border-top: 1px solid var(--lines-color);

  @media ${device.mobileL} {
    flex-direction: column;
  }
`;

export const ModalActionLink = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 500;
  background: var(--button-gray);
  color: var(--secondary-color-white);
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;

  &:not(.disabled):hover {
    background: var(--button-gray-hover);
    border-color: var(--secondary-color-purple);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }
`;
