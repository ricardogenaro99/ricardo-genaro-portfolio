import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { useParams } from "react-router-dom";
import {
  CardProyecto,
  ContainerProyectos,
  EmptyProjectsState,
  FiltersPanel,
  ItemCheckSpanDefault,
  MobileFilesBar,
  ProjectFile,
  ProjectFilesTree,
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
import {
  getProjectFileName,
  getProjectPath,
} from "app/components/proyectos/util";
import { Enumeracion, Explorer, EditorTabBar } from "app/shared/components";
import {
  ContainerExplorerAndContentTemplate,
  WorkStationSectionTemplate,
  EditorPaneTemplate,
} from "app/templates/Templates";
import { ICONS_TECH, PROJECTS } from "app/shared/utils/globalConsts";
import Error404 from "./Error404";

const PROYECTOS_TABS = [{ name: "proyectos.json", path: "/proyectos" }];

const PROJECT_FILE_TABS = PROJECTS.map((project) => ({
  name: getProjectFileName(project),
  path: getProjectPath(project),
}));

const SHORT_FILTER_LABELS = {
  aws: "AWS",
};

// Destacados cuya captura entra en la primera pantalla de escritorio
const FIRST_SCREEN_PROJECTS = 2;

// Solo se ofrecen filtros que devuelven al menos un proyecto
const AVAILABLE_FILTERS = ICONS_TECH.filter(
  (tech) =>
    tech.visible === true &&
    PROJECTS.some((project) => project.tags.includes(tech.name))
);

// Al desmontarse, la lista sigue en el documento y el scroll aún es el suyo
const ProjectsList = ({ onLeave, children }) => {
  useLayoutEffect(() => onLeave, [onLeave]);
  return children;
};

const Proyectos = () => {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);
  const [filters, setFilters] = useState(() =>
    AVAILABLE_FILTERS.map((e) => ({
      ...e,
      active: false,
    }))
  );

  const scrollRef = useRef(null);
  const titleRef = useRef(null);
  const lastSlugRef = useRef(slug);
  const listScrollRef = useRef({ pane: 0, page: 0 });

  // Según el alto disponible se desplaza la ventana o el panel del editor
  const saveListScroll = useCallback(() => {
    listScrollRef.current = {
      pane: scrollRef.current?.scrollTop ?? 0,
      page: document.documentElement.scrollTop,
    };
  }, []);

  // Un archivo se abre arriba y la lista vuelve a donde estaba. El foco solo se
  // mueve al navegar entre ellos, no en la carga inicial.
  useLayoutEffect(() => {
    const lastSlug = lastSlugRef.current;
    if (lastSlug === slug) return;
    lastSlugRef.current = slug;

    const pane = scrollRef.current;
    if (!pane) return;

    const scroll = slug ? { pane: 0, page: 0 } : listScrollRef.current;
    pane.scrollTop = scroll.pane;
    document.documentElement.scrollTop = scroll.page;

    // Con un filtro activo, el proyecto del que se viene puede no estar
    const detailsLink = slug
      ? null
      : pane.querySelector(`a[href="${getProjectPath({ slug: lastSlug })}"]`);
    (detailsLink || titleRef.current)?.focus({ preventScroll: true });
  }, [slug]);

  // En un archivo, el navegador no debe recuperar su propio scroll al ir
  // adelante: se adelantaría al guardado del de la lista
  useEffect(() => {
    if (!slug) return undefined;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = "auto";
    };
  }, [slug]);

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
        content: slug ? (
          <ProjectFilesTree activeSlug={slug} />
        ) : (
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
    [slug, filters, hasActiveFilters, handleResetFilters, toggleFilter]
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

  if (slug && !project) return <Error404 />;

  const tabs = project
    ? [
        ...PROYECTOS_TABS,
        {
          name: getProjectFileName(project),
          path: getProjectPath(project),
          closeTo: "/proyectos",
        },
      ]
    : PROYECTOS_TABS;

  return (
    <ContainerExplorerAndContentTemplate>
      <FiltersPanel>
        <Explorer sections={sectionsExplorer} />
      </FiltersPanel>
      <EditorPaneTemplate>
        <EditorTabBar tabs={tabs} />
        {project ? (
          <MobileFilesBar aria-label="Cambiar de proyecto">
            <EditorTabBar tabs={PROJECT_FILE_TABS} showOnMobile />
          </MobileFilesBar>
        ) : null}
        <WorkStationSectionTemplate ref={scrollRef}>
          <ContainerProyectos>
            <Enumeracion>
              {project ? (
                <ProjectFile project={project} titleRef={titleRef} />
              ) : (
                <ProjectsList onLeave={saveListScroll}>
                  <WorkspaceHeader>
                    <WorkspaceTitle ref={titleRef} tabIndex={-1}>
                      Proyectos
                    </WorkspaceTitle>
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
                      {featuredProjects.map((project, i) => (
                        <CardProyecto
                          key={project.id}
                          project={project}
                          featured
                          imageLoading={
                            i < FIRST_SCREEN_PROJECTS ? "eager" : "lazy"
                          }
                        />
                      ))}
                    </ProjectsSection>
                  ) : null}

                  {otherProjects.length > 0 ? (
                    <ProjectsSection>
                      <SectionHeading>{othersHeading}</SectionHeading>
                      {otherProjects.map((project) => (
                        <CardProyecto key={project.id} project={project} />
                      ))}
                    </ProjectsSection>
                  ) : null}
                </ProjectsList>
              )}
            </Enumeracion>
          </ContainerProyectos>
        </WorkStationSectionTemplate>
      </EditorPaneTemplate>
    </ContainerExplorerAndContentTemplate>
  );
};

export default Proyectos;
