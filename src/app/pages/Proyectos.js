import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useLocation } from "react-router-dom";
import {
  CardProyecto,
  ContainerProyectos,
  EmptyProjectsState,
  FiltersPanel,
  ItemCheckSpanDefault,
  ProjectDetailModal,
  ProjectsSection,
  QuickFilterButton,
  QuickFiltersBar,
  ResetFiltersButton,
  SectionExplorerProyectos,
  SectionHeading,
  WorkspaceCount,
  WorkspaceHeader,
  WorkspaceTitle,
} from "app/components/proyectos";
import { Enumeracion, Explorer, EditorTabBar } from "app/shared/components";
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

const Proyectos = () => {
  const [filters, setFilters] = useState(() =>
    AVAILABLE_FILTERS.map((e) => ({
      ...e,
      active: false,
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
        element.active ? { ...element, active: false } : element
      )
    );
  }, []);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const hasActiveFilters = filters.some((filter) => filter.active);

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
    if (!hasActiveFilters) {
      return `${filteredProjects.length} de ${PROJECTS.length} proyectos`;
    }
    return `${filteredProjects.length} ${
      filteredProjects.length === 1
        ? "proyecto filtrado"
        : "proyectos filtrados"
    }`;
  }, [filteredProjects.length, hasActiveFilters]);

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
            {hasActiveFilters ? (
              <ResetFiltersButton type="button" onClick={handleResetFilters}>
                Restablecer
              </ResetFiltersButton>
            ) : null}
          </SectionExplorerProyectos>
        ),
      },
    ],
    [filters, hasActiveFilters, handleResetFilters, toggleFilter]
  );

  const isSingleResult = filteredProjects.length === 1;
  const featuredHeading = isSingleResult
    ? "// proyecto destacado"
    : "// proyectos destacados";
  const othersHeading = isSingleResult
    ? "// proyecto"
    : featuredProjects.length > 0
    ? "// más proyectos"
    : "// proyectos";

  return (
    <ContainerExplorerAndContentTemplate>
      <FiltersPanel>
        <Explorer sections={sectionsExplorer} />
      </FiltersPanel>
      <EditorPaneTemplate>
        <EditorTabBar tabs={PROYECTOS_TABS} />
        <WorkStationSectionTemplate ref={scrollRef}>
          <ContainerProyectos>
            <Enumeracion>
              <WorkspaceHeader>
                <WorkspaceTitle>Proyectos</WorkspaceTitle>
                <WorkspaceCount aria-live="polite">
                  {projectCountLabel}
                </WorkspaceCount>
              </WorkspaceHeader>

              <QuickFiltersBar
                role="group"
                aria-label="Filtros rápidos por tecnología"
              >
                {filters.map((filter) => (
                  <QuickFilterButton
                    key={filter.id}
                    type="button"
                    aria-pressed={filter.active}
                    onClick={() => toggleFilter(filter.id)}
                  >
                    {SHORT_FILTER_LABELS[filter.name] || filter.label}
                  </QuickFilterButton>
                ))}

                {hasActiveFilters ? (
                  <ResetFiltersButton
                    type="button"
                    onClick={handleResetFilters}
                  >
                    Restablecer
                  </ResetFiltersButton>
                ) : null}
              </QuickFiltersBar>

              {filteredProjects.length === 0 ? (
                <EmptyProjectsState>
                  No se encontraron proyectos
                </EmptyProjectsState>
              ) : null}

              {featuredProjects.length > 0 ? (
                <ProjectsSection>
                  <SectionHeading>{featuredHeading}</SectionHeading>
                  {featuredProjects.map((project) => (
                    <CardProyecto
                      key={project.id}
                      project={project}
                      featured
                      onSelect={handleSelectProject}
                    />
                  ))}
                </ProjectsSection>
              ) : null}

              {otherProjects.length > 0 ? (
                <ProjectsSection>
                  <SectionHeading>{othersHeading}</SectionHeading>
                  {otherProjects.map((project) => (
                    <CardProyecto
                      key={project.id}
                      project={project}
                      onSelect={handleSelectProject}
                    />
                  ))}
                </ProjectsSection>
              ) : null}
            </Enumeracion>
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
