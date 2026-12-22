import { memo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { inProcessImage } from "app/assets/proyectos";
import { ImageWithSkeleton } from "app/shared/components";
import { getProjectPath, getTechNames } from "../util";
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

const CardProyecto = memo(({ project, featured = false }) => {
  const navigate = useNavigate();
  const path = getProjectPath(project);

  // La fila entera abre el archivo, salvo al pulsar sus propias acciones o al
  // seleccionar texto
  const handleRowClick = (event) => {
    if (event.target.closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    navigate(path);
  };

  const techAndActions = (
    <>
      <ProjectTech $spaced={featured}>{getTechNames(project.tags)}</ProjectTech>
      <ProjectActions>
        <ProjectAction
          as={Link}
          to={path}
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
