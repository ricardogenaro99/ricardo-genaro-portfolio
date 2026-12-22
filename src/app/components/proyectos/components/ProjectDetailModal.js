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
  CardMeta,
  CardMetaFeatured,
  CardMetaSeparator,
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
} from "../styles/StyledComponents";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex="0"]';

// Mantiene el foco dentro del diálogo al recorrerlo con Tab y Shift+Tab
const trapFocus = (event, dialog) => {
  if (!dialog) return;

  const focusable = [...dialog.querySelectorAll(FOCUSABLE_SELECTOR)];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  const isOutside = active === dialog || !dialog.contains(active);

  if (event.shiftKey && (isOutside || active === first)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (isOutside || active === last)) {
    event.preventDefault();
    first.focus();
  }
};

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
      } else if (event.key === "Tab") {
        trapFocus(event, dialogRef.current);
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
  const category = project.metadata?.categoria || null;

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
          <ModalPath>{`~/proyectos/${project.name}`}</ModalPath>

          <ModalCloseButton
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalles del proyecto"
            title="Cerrar (Esc)"
          >
            <RiCloseLine size={20} aria-hidden="true" />
          </ModalCloseButton>
        </ModalTopBar>

        <ModalScrollBody
          role="group"
          aria-labelledby="project-detail-modal-title"
          tabIndex={0}
        >
          <ModalMediaFrame>
            <ImageWithSkeleton
              src={project.linkImage || inProcessImage}
              alt={project.alt || project.name}
              loading="eager"
            />
          </ModalMediaFrame>

          <ModalHeader>
            {project.featured || category ? (
              <CardMeta>
                {project.featured ? (
                  <CardMetaFeatured>Destacado</CardMetaFeatured>
                ) : null}
                {project.featured && category ? (
                  <CardMetaSeparator aria-hidden="true">·</CardMetaSeparator>
                ) : null}
                {category ? <span>{category}</span> : null}
              </CardMeta>
            ) : null}

            <ModalTitle id="project-detail-modal-title">
              {project.name}
            </ModalTitle>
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
