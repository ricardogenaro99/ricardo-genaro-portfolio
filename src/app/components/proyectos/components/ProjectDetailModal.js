import { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import {
  RiCloseLine,
  RiExternalLinkLine,
  RiGithubFill,
} from "react-icons/ri";
import { inProcessImage } from "app/assets/proyectos";
import { ImageWithSkeleton } from "app/shared/components";
import { ProjectTechPill, isGithubLink } from "./CardProyecto";
import {
  CardTitleGroup,
  CategoryPill,
  FeaturedBadge,
  ModalActionLink,
  ModalActionsBar,
  ModalBackdrop,
  ModalCloseButton,
  ModalDescription,
  ModalDialog,
  ModalHeader,
  ModalMediaFrame,
  ModalMetadataCard,
  ModalMetadataGrid,
  ModalMetadataKey,
  ModalMetadataVal,
  ModalPath,
  ModalScrollBody,
  ModalSection,
  ModalSectionTitle,
  ModalTechGrid,
  ModalTitle,
  ModalTopBar,
  ModalTopMeta,
  WindowDot,
  WindowDots,
} from "../styles/StyledComponents";

const ProjectDetailModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousFocused = document.activeElement;
    document.body.style.overflow = "hidden";

    if (dialogRef.current) {
      dialogRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (onClose) {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocused && typeof previousFocused.focus === "function") {
        previousFocused.focus();
      }
    };
  }, [project, onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget && onClose) {
      onClose();
    }
  };

  if (!project) return null;

  const metadataEntries = project.metadata
    ? Object.entries(project.metadata)
    : [];
  const tags = project.tags || [];
  const links = project.projects || [];

  return ReactDOM.createPortal(
    <ModalBackdrop onClick={handleBackdropClick}>
      <ModalDialog
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-modal-title"
        tabIndex={-1}
      >
        <ModalTopBar>
          <ModalTopMeta>
            <WindowDots aria-hidden="true">
              <WindowDot $dotColor="#ff5f56" />
              <WindowDot $dotColor="#ffbd2e" />
              <WindowDot $dotColor="#27c93f" />
            </WindowDots>
            <ModalPath>{`~/proyectos/${project.name}.json`}</ModalPath>
          </ModalTopMeta>

          <ModalCloseButton
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalles del proyecto"
            title="Cerrar (Esc)"
          >
            <RiCloseLine size={20} aria-hidden="true" />
          </ModalCloseButton>
        </ModalTopBar>

        <ModalScrollBody>
          <ModalMediaFrame>
            <ImageWithSkeleton
              src={project.linkImage || inProcessImage}
              alt={project.alt || project.name}
              loading="eager"
            />
          </ModalMediaFrame>

          <ModalHeader>
            <CardTitleGroup>
              <ModalTitle id="project-detail-modal-title">
                {project.name}
              </ModalTitle>
              {project.featured ? (
                <FeaturedBadge>FEATURED</FeaturedBadge>
              ) : null}
            </CardTitleGroup>
            {project.metadata?.categoria ? (
              <CategoryPill>{project.metadata.categoria}</CategoryPill>
            ) : null}
          </ModalHeader>

          <ModalDescription>{project.description}</ModalDescription>

          <ModalSection>
            <ModalSectionTitle>{"// detalles & arquitectura"}</ModalSectionTitle>

            {metadataEntries.length > 0 ? (
              <ModalMetadataGrid>
                {metadataEntries.map(([key, value]) => (
                  <ModalMetadataCard key={key}>
                    <ModalMetadataKey>{key}</ModalMetadataKey>
                    <ModalMetadataVal>{value}</ModalMetadataVal>
                  </ModalMetadataCard>
                ))}
              </ModalMetadataGrid>
            ) : null}

            <ModalTechGrid>
              {tags.map((tag) => (
                <ProjectTechPill key={tag} tag={tag} />
              ))}
            </ModalTechGrid>
          </ModalSection>

          {links.length > 0 ? (
            <ModalActionsBar>
              {links.map((item, idx) => {
                const isGithub = isGithubLink(item.linkProject);
                const label = item.alias || "ver-proyecto";
                const icon = isGithub ? (
                  <RiGithubFill size={16} aria-hidden="true" />
                ) : (
                  <RiExternalLinkLine size={16} aria-hidden="true" />
                );

                return item.prod ? (
                  <ModalActionLink
                    key={`${label}-${idx}`}
                    as="a"
                    href={item.linkProject}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {icon}
                    <span>{label}</span>
                  </ModalActionLink>
                ) : (
                  <ModalActionLink
                    key={`${label}-${idx}`}
                    type="button"
                    disabled
                    className="disabled"
                  >
                    {icon}
                    <span>{label}</span>
                  </ModalActionLink>
                );
              })}
            </ModalActionsBar>
          ) : null}
        </ModalScrollBody>
      </ModalDialog>
    </ModalBackdrop>,
    document.body
  );
};

export default ProjectDetailModal;
