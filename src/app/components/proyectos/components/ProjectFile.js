import { Link } from "react-router-dom";
import { PROJECTS } from "app/shared/utils/globalConsts";
import { getProjectFileName, getProjectPath, getTechNames } from "../util";
import {
  BackLink,
  Decision,
  FileFooter,
  FileSection,
  FileSummary,
  FlowArrow,
  FlowSteps,
  ProjectAction,
  ProjectActions,
  ProjectFileContainer,
  ProjectScreenshot,
  ProjectTech,
  ProjectType,
  SectionHeading,
  WorkspaceTitle,
} from "../styles/StyledComponents";
import ProjectLinks from "./ProjectLinks";

const ProjectFile = ({ project, titleRef }) => {
  const { name, metadata, year, summary, flow, decisions, image, alt } =
    project;
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  const actions = (
    <FileSection as="div">
      <ProjectActions>
        <ProjectLinks project={project} />
      </ProjectActions>
    </FileSection>
  );

  return (
    <ProjectFileContainer>
      <BackLink as={Link} to="/proyectos">
        <span aria-hidden="true">{"← "}</span>
        proyectos.json
      </BackLink>

      <WorkspaceTitle ref={titleRef} tabIndex={-1}>
        {name}
      </WorkspaceTitle>
      <ProjectType>{`${metadata.tipo} · ${metadata.rol} · ${year}`}</ProjectType>
      <FileSummary>{summary}</FileSummary>

      {/* Con captura, va con los enlaces en la primera pantalla */}
      {project.linkImage ? (
        <>
          {actions}
          <ProjectScreenshot
            src={project.linkImage}
            alt={alt}
            width={image.width}
            height={image.height}
            $ratio={image.width / image.height}
          />
        </>
      ) : null}

      {flow ? (
        <FileSection>
          <SectionHeading>{`// ${flow.title}`}</SectionHeading>
          {/* Safari deja de anunciar la lista al quitarle los marcadores */}
          <FlowSteps role="list">
            {flow.steps.map((step, i) => (
              <li key={step.name}>
                <strong>{step.name}</strong>
                <span>{step.detail}</span>
                {i < flow.steps.length - 1 ? (
                  <FlowArrow aria-hidden="true" />
                ) : null}
              </li>
            ))}
          </FlowSteps>
        </FileSection>
      ) : null}

      {decisions ? (
        <FileSection>
          <SectionHeading>{"// decisiones"}</SectionHeading>
          {decisions.map(({ title, text }) => (
            <Decision key={title}>
              <strong>{title}</strong> {text}
            </Decision>
          ))}
        </FileSection>
      ) : null}

      <FileSection>
        <SectionHeading>{"// tecnologías"}</SectionHeading>
        <ProjectTech>{getTechNames(project.tags)}</ProjectTech>
      </FileSection>

      {project.linkImage ? null : actions}

      <FileFooter aria-label="Navegación entre proyectos">
        <ProjectAction as={Link} to="/proyectos">
          <span aria-hidden="true">{"← "}</span>
          proyectos.json
        </ProjectAction>
        <ProjectAction as={Link} to={getProjectPath(next)}>
          {`siguiente: ${getProjectFileName(next)}`}
          <span aria-hidden="true">{" →"}</span>
        </ProjectAction>
      </FileFooter>
    </ProjectFileContainer>
  );
};

export default ProjectFile;
