import { RiMarkdownFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { SectionExplorerSobreMi } from "app/components/sobre-mi/styles/StyledComponents";
import { PROJECTS } from "app/shared/utils/globalConsts";
import { getProjectFileName, getProjectPath } from "../util";

const ProjectFilesTree = ({ activeSlug }) => (
  <SectionExplorerSobreMi as="nav" aria-label="Archivos de proyectos">
    <ul>
      {PROJECTS.map((project) => (
        <li key={project.slug}>
          <span className="item-list-span">
            <Link
              to={getProjectPath(project)}
              aria-current={project.slug === activeSlug ? "page" : undefined}
            >
              <span className="section_explorer-flex">
                <RiMarkdownFill />
                {getProjectFileName(project)}
              </span>
            </Link>
          </span>
        </li>
      ))}
    </ul>
  </SectionExplorerSobreMi>
);

export default ProjectFilesTree;
