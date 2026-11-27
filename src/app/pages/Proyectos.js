import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useLocation } from "react-router-dom";
import {
  CardProyecto,
  ContainerProyectos,
  EmptyProjectsState,
  FeaturedProjectsList,
  ItemCheckSpanDefault,
  ProjectDetailModal,
  ProjectsSection,
  SectionExplorerProyectos,
  SectionHeading,
} from "app/components/proyectos";
import { Explorer, EditorTabBar } from "app/shared/components";
import { convertSizeCss } from "app/shared/utils/globalFuntions";
import {
  ContainerExplorerAndContentTemplate,
  GridAutoFitTemplate,
  WorkStationSectionTemplate,
  EditorPaneTemplate,
} from "app/templates/Templates";
import { ICONS_TECH, PROJECTS } from "app/shared/utils/globalConsts";

const PROYECTOS_TABS = [{ name: "proyectos.json", path: "/proyectos" }];
const CARD_MAX_WIDTH = 420;

const Proyectos = () => {
  const [filters, setFilters] = useState(() =>
    ICONS_TECH.filter((e) => e.visible === true).map((e) => ({
      ...e,
      active: true,
    }))
  );
  const [selectedProject, setSelectedProject] = useState(null);

  const location = useLocation();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  const toggleFilter = useCallback((id) => {
    setFilters((prevFilters) =>
      prevFilters.map((element) =>
        element.id === id ? { ...element, active: !element.active } : element
      )
    );
  }, []);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const filteredProjects = useMemo(() => {
    const activeFilterNames = new Set(
      filters.filter((filter) => filter.active).map((filter) => filter.name)
    );

    if (activeFilterNames.size === 0) {
      return PROJECTS;
    }

    return PROJECTS.filter((project) =>
      project.tags.some((tag) => activeFilterNames.has(tag))
    );
  }, [filters]);

  const { featuredProjects, otherProjects } = useMemo(() => {
    return filteredProjects.reduce(
      (acc, project) => {
        if (project.featured) {
          acc.featuredProjects.push(project);
        } else {
          acc.otherProjects.push(project);
        }
        return acc;
      },
      { featuredProjects: [], otherProjects: [] }
    );
  }, [filteredProjects]);

  const sectionsExplorer = useMemo(
    () => [
      {
        title: "proyectos",
        content: (
          <SectionExplorerProyectos>
            {filters.map((data) => (
              <span key={data.id} className="section_explorer-flex">
                <ItemCheckSpanDefault
                  label={data.label}
                  name={data.name}
                  active={data.active}
                  logo={data.logo}
                  setActive={() => toggleFilter(data.id)}
                />
              </span>
            ))}
          </SectionExplorerProyectos>
        ),
      },
    ],
    [filters, toggleFilter]
  );

  const cardMaxWidthCss = convertSizeCss(CARD_MAX_WIDTH);

  return (
    <ContainerExplorerAndContentTemplate>
      <Explorer sections={sectionsExplorer} />
      <EditorPaneTemplate>
        <EditorTabBar tabs={PROYECTOS_TABS} />
        <WorkStationSectionTemplate ref={scrollRef}>
          <ContainerProyectos>
            {filteredProjects.length === 0 ? (
              <EmptyProjectsState>
                No se encontraron proyectos
              </EmptyProjectsState>
            ) : (
              <>
                {featuredProjects.length > 0 ? (
                  <ProjectsSection>
                    <SectionHeading>{"// proyectos destacados"}</SectionHeading>
                    <FeaturedProjectsList>
                      {featuredProjects.map((project) => (
                        <CardProyecto
                          key={project.id}
                          project={project}
                          featured
                          onSelect={handleSelectProject}
                        />
                      ))}
                    </FeaturedProjectsList>
                  </ProjectsSection>
                ) : null}

                {otherProjects.length > 0 ? (
                  <ProjectsSection>
                    <SectionHeading>{"// otros proyectos"}</SectionHeading>
                    <GridAutoFitTemplate $minmax="330px">
                      {otherProjects.map((project) => (
                        <CardProyecto
                          key={project.id}
                          maxWidth={cardMaxWidthCss}
                          project={project}
                          onSelect={handleSelectProject}
                        />
                      ))}
                    </GridAutoFitTemplate>
                  </ProjectsSection>
                ) : null}
              </>
            )}
          </ContainerProyectos>
        </WorkStationSectionTemplate>
      </EditorPaneTemplate>

      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseModal}
      />
    </ContainerExplorerAndContentTemplate>
  );
};

export default Proyectos;
