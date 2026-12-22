import { ProjectAction, UnavailableAction } from "../styles/StyledComponents";

// Demos y repositorios de un proyecto. El nombre accesible incluye el proyecto
// porque varios comparten la misma etiqueta.
const ProjectLinks = ({ project }) =>
  (project.projects || []).map((item) => {
    const label = item.alias || "ver-proyecto";

    return item.prod ? (
      <ProjectAction
        key={item.linkProject}
        as="a"
        href={item.linkProject}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} de ${project.name}`}
      >
        {label}
      </ProjectAction>
    ) : (
      <UnavailableAction key={item.linkProject}>
        {`${label} (no disponible)`}
      </UnavailableAction>
    );
  });

export default ProjectLinks;
