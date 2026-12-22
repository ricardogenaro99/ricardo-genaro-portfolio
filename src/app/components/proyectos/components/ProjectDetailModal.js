import { Fragment, useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import { RiCloseLine } from "react-icons/ri";
import { inProcessImage } from "app/assets/proyectos";
import { ImageWithSkeleton } from "app/shared/components";
import { getTechNames } from "./CardProyecto";
import ProjectLinks from "./ProjectLinks";
import {
  ModalBackdrop,
  ModalCloseButton,
  ModalData,
  ModalDescription,
  ModalDialog,
  ModalMedia,
  ModalPath,
  ModalScrollBody,
  ModalTitle,
  ModalTopBar,
  ProjectActions,
} from "../styles/StyledComponents";

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex="0"]';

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

  const dataEntries = [
    ...Object.entries(project.metadata || {}),
    ["tecnologías", getTechNames(project.tags)],
  ];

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
          <ModalMedia>
            <ImageWithSkeleton
              src={project.linkImage || inProcessImage}
              alt={project.alt || project.name}
              loading="eager"
            />
          </ModalMedia>

          <ModalTitle id="project-detail-modal-title">
            {project.name}
          </ModalTitle>
          <ModalDescription>{project.description}</ModalDescription>

          <ModalData>
            {dataEntries.map(([key, value]) => (
              <Fragment key={key}>
                <dt>{`${key}:`}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </ModalData>

          <ProjectActions>
            <ProjectLinks project={project} />
          </ProjectActions>
        </ModalScrollBody>
      </ModalDialog>
    </ModalBackdrop>,
    document.body
  );
};

export default ProjectDetailModal;
