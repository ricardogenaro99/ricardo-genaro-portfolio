import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useLocation } from "react-router-dom";
import {
  AdaptiveProjectsGrid,
  CardProyecto,
  ContainerProyectos,
  EmptyProjectsState,
  FeaturedProjectsGrid,
  ItemCheckSpanDefault,
  ProjectDetailModal,
  ProjectsSection,
  QuickFilterChip,
  QuickFiltersBar,
  ResetFiltersButton,
  SectionExplorerProyectos,
  SectionHeading,
  TechChipIcon,
  WorkspaceCount,
  WorkspaceHeader,
  WorkspaceHeaderTop,
  WorkspaceTitle,
  WorkspaceTitleGroup,
  getReadableTechAccent,
} from "app/components/proyectos";
import { Explorer, EditorTabBar, TechIcon } from "app/shared/components";
import {
  ContainerExplorerAndContentTemplate,
  WorkStationSectionTemplate,
  EditorPaneTemplate,
} from "app/templates/Templates";
import { ICONS_TECH, PROJECTS } from "app/shared/utils/globalConsts";

const PROYECTOS_TABS = [{ name: "proyectos.json", path: "/proyectos" }];

const SHORT_FILTER_LABELS = {
  aws: "AWS",
};

// Solo se ofrecen filtros que devuelven al menos un proyecto
const AVAILABLE_FILTERS = ICONS_TECH.filter(
  (tech) =>
    tech.visible === true &&
    PROJECTS.some((project) => project.tags.includes(tech.name))
);

const getAdaptiveColumns = (count) => {
  if (count <= 1) return 1;
  if (count === 2 || count === 4) return 2;
  return 3;
};

const Proyectos = () => {
  const [filters, setFilters] = useState(() =>
    AVAILABLE_FILTERS.map((e) => ({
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

  const handleResetFilters = useCallback(() => {
    setFilters((prevFilters) =>
      prevFilters.map((element) =>
        element.active ? element : { ...element, active: true }
      )
    );
  }, []);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const activeFiltersCount = useMemo(
    () => filters.filter((filter) => filter.active).length,
    [filters]
  );

  const hasInactiveFilters = activeFiltersCount < filters.length;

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

  const projectCountLabel = useMemo(() => {
    if (!hasInactiveFilters || activeFiltersCount === 0) {
      return `${filteredProjects.length} de ${PROJECTS.length} proyectos`;
    }
    return `${filteredProjects.length} ${
      filteredProjects.length === 1 ? "proyecto filtrado" : "proyectos filtrados"
    }`;
  }, [activeFiltersCount, filteredProjects.length, hasInactiveFilters]);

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

  const isSingleResult = filteredProjects.length === 1;
  const singleResultProject = isSingleResult ? filteredProjects[0] : null;
  const otherColumns = getAdaptiveColumns(otherProjects.length);

  return (
    <ContainerExplorerAndContentTemplate>
      <Explorer sections={sectionsExplorer} />
      <EditorPaneTemplate>
        <EditorTabBar tabs={PROYECTOS_TABS} />
        <WorkStationSectionTemplate ref={scrollRef}>
          <ContainerProyectos>
            <WorkspaceHeader>
              <WorkspaceHeaderTop>
                <WorkspaceTitleGroup>
                  <WorkspaceTitle>Proyectos</WorkspaceTitle>
                  <WorkspaceCount aria-live="polite">
                    {projectCountLabel}
                  </WorkspaceCount>
                </WorkspaceTitleGroup>
              </WorkspaceHeaderTop>

              <QuickFiltersBar
                role="group"
                aria-label="Filtros rápidos por tecnología"
              >
                {filters.map((filter) => (
                  <QuickFilterChip
                    key={filter.id}
                    type="button"
                    $active={filter.active}
                    aria-pressed={filter.active}
                    title={filter.label}
                    onClick={() => toggleFilter(filter.id)}
                  >
                    <TechChipIcon
                      $color={
                        filter.active
                          ? getReadableTechAccent(filter)
                          : "var(--secondary-color-gray)"
                      }
                      aria-hidden="true"
                    >
                      <TechIcon name={filter.logo} size={14} />
                    </TechChipIcon>
                    <span>
                      {SHORT_FILTER_LABELS[filter.name] || filter.label}
                    </span>
                  </QuickFilterChip>
                ))}

                {hasInactiveFilters ? (
                  <ResetFiltersButton type="button" onClick={handleResetFilters}>
                    Restablecer todos
                  </ResetFiltersButton>
                ) : null}
              </QuickFiltersBar>
            </WorkspaceHeader>

            {filteredProjects.length === 0 ? (
              <EmptyProjectsState>
                No se encontraron proyectos
              </EmptyProjectsState>
            ) : isSingleResult ? (
              <ProjectsSection>
                <SectionHeading>
                  {singleResultProject.featured
                    ? "// proyecto destacado"
                    : "// proyecto"}
                </SectionHeading>
                <AdaptiveProjectsGrid $columns={1}>
                  <CardProyecto
                    key={singleResultProject.id}
                    project={singleResultProject}
                    featured={Boolean(singleResultProject.featured)}
                    layout="spotlight"
                    onSelect={handleSelectProject}
                  />
                </AdaptiveProjectsGrid>
              </ProjectsSection>
            ) : (
              <>
                {featuredProjects.length > 0 ? (
                  <ProjectsSection>
                    <SectionHeading>{"// proyectos destacados"}</SectionHeading>
                    <FeaturedProjectsGrid $single={featuredProjects.length === 1}>
                      {featuredProjects.map((project) => (
                        <CardProyecto
                          key={project.id}
                          project={project}
                          featured
                          layout={
                            featuredProjects.length === 1
                              ? "spotlight"
                              : "vertical"
                          }
                          onSelect={handleSelectProject}
                        />
                      ))}
                    </FeaturedProjectsGrid>
                  </ProjectsSection>
                ) : null}

                {otherProjects.length > 0 ? (
                  <ProjectsSection>
                    <SectionHeading>
                      {featuredProjects.length > 0
                        ? "// más proyectos"
                        : "// proyectos"}
                    </SectionHeading>
                    <AdaptiveProjectsGrid $columns={otherColumns}>
                      {otherProjects.map((project) => (
                        <CardProyecto
                          key={project.id}
                          project={project}
                          layout={
                            otherProjects.length === 1
                              ? "spotlight"
                              : "vertical"
                          }
                          onSelect={handleSelectProject}
                        />
                      ))}
                    </AdaptiveProjectsGrid>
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
