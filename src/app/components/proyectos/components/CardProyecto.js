import { memo } from "react";
import { inProcessImage } from "app/assets/proyectos";
import { ImageWithSkeleton } from "app/shared/components";
import { ICONS_TECH_MAP } from "app/shared/utils/globalConsts";
import {
  ProjectAction,
  ProjectActions,
  ProjectDescription,
  ProjectMedia,
  ProjectRow,
  ProjectTech,
  ProjectText,
  ProjectTitle,
  ProjectType,
} from "../styles/StyledComponents";
import ProjectLinks from "./ProjectLinks";

export const getTechNames = (tags = []) =>
  tags.map((tag) => ICONS_TECH_MAP[tag]?.label || tag).join(", ");

const CardProyecto = memo(({ project, featured = false, onSelect }) => {
  const openDetails = () => onSelect(project);

  // La fila entera abre el detalle, salvo al pulsar sus propias acciones o al
  // seleccionar texto
  const handleRowClick = (event) => {
    if (event.target.closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    openDetails();
  };

  const techAndActions = (
    <>
      <ProjectTech $spaced={featured}>{getTechNames(project.tags)}</ProjectTech>
      <ProjectActions>
        <ProjectAction
          type="button"
          onClick={openDetails}
          aria-label={`Ver detalles de ${project.name}`}
        >
          Ver detalles
        </ProjectAction>
        <ProjectLinks project={project} />
      </ProjectActions>
    </>
  );

  return (
    <ProjectRow onClick={handleRowClick}>
      {featured ? (
        <ProjectMedia>
          <ImageWithSkeleton
            src={project.linkImage || inProcessImage}
            alt={project.alt || project.name}
            loading="eager"
          />
        </ProjectMedia>
      ) : null}

      <ProjectText>
        <ProjectTitle>{project.name}</ProjectTitle>
        {featured ? <ProjectType>{project.metadata?.tipo}</ProjectType> : null}
        <ProjectDescription>{project.description}</ProjectDescription>
        {featured ? techAndActions : null}
      </ProjectText>

      {featured ? null : <ProjectText>{techAndActions}</ProjectText>}
    </ProjectRow>
  );
});

export default CardProyecto;
