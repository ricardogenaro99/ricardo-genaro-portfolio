import { memo, useCallback } from "react";
import {
  RiExternalLinkLine,
  RiGithubFill,
  RiTerminalBoxLine,
} from "react-icons/ri";
import { inProcessImage } from "app/assets/proyectos";
import { ImageWithSkeleton, TechIcon } from "app/shared/components";
import { ICONS_TECH_MAP } from "app/shared/utils/globalConsts";
import {
  ActionLinkButton,
  BrowserFrame,
  BrowserPath,
  BrowserTopBar,
  BrowserViewport,
  CardBody,
  CardContentCol,
  CardDescription,
  CardFooter,
  CardHeaderRow,
  CardModelStyle,
  CardTitle,
  CardTitleGroup,
  CategoryPill,
  ContainerCardProyecto,
  DetailsButton,
  FeaturedBadge,
  GithubIconLink,
  TechMorePill,
  TechPill,
  TechPillIcon,
  TechPillsRow,
  WindowDot,
  WindowDots,
} from "../styles/StyledComponents";

export const isGithubLink = (url) =>
  typeof url === "string" && url.toLowerCase().includes("github.com");

export const ProjectTechPill = ({ tag }) => {
  const techInfo = ICONS_TECH_MAP[tag];
  return (
    <TechPill $accentColor={techInfo?.bgColor}>
      <TechPillIcon
        $bgColor={techInfo?.bgColor}
        $iconColor={techInfo?.propsStyleLogo?.color}
      >
        <TechIcon name={techInfo?.logo || tag} size={13} aria-hidden="true" />
      </TechPillIcon>
      <span>{techInfo?.label || tag}</span>
    </TechPill>
  );
};

const CardProyecto = memo(({ maxWidth, project, featured = false, onSelect }) => {
  const tags = project.tags || [];
  const maxVisibleTags = featured ? 5 : 4;
  const visibleTags = tags.slice(0, maxVisibleTags);
  const extraTagsCount = tags.length - visibleTags.length;

  const links = project.projects || [];
  const primaryDemo = links.find((item) => !isGithubLink(item.linkProject)) || null;
  const githubRepo = links.find((item) => isGithubLink(item.linkProject)) || null;

  const handleCardClick = useCallback(
    (event) => {
      if (!event.target.closest("a, button")) {
        if (onSelect) {
          onSelect(project);
        }
      }
    },
    [onSelect, project]
  );

  const handleDetailsClick = useCallback(() => {
    if (onSelect) {
      onSelect(project);
    }
  }, [onSelect, project]);

  return (
    <ContainerCardProyecto
      $maxWidth={featured ? "100%" : maxWidth}
      $featured={featured}
    >
      <CardModelStyle $featured={featured} onClick={handleCardClick}>
        <BrowserFrame $featured={featured}>
          <BrowserTopBar>
            <WindowDots aria-hidden="true">
              <WindowDot $dotColor="#ff5f56" />
              <WindowDot $dotColor="#ffbd2e" />
              <WindowDot $dotColor="#27c93f" />
            </WindowDots>
            <BrowserPath>{`~/projects/${project.name}`}</BrowserPath>
          </BrowserTopBar>
          <BrowserViewport>
            <ImageWithSkeleton
              src={project.linkImage || inProcessImage}
              alt={project.alt || project.name}
              loading="eager"
            />
          </BrowserViewport>
        </BrowserFrame>

        <CardContentCol>
          <CardBody $featured={featured}>
            <CardHeaderRow>
              <CardTitleGroup>
                <CardTitle $featured={featured}>{project.name}</CardTitle>
                {featured ? <FeaturedBadge>FEATURED</FeaturedBadge> : null}
              </CardTitleGroup>
              {project.metadata?.categoria ? (
                <CategoryPill title={project.metadata.categoria}>
                  {project.metadata.categoria}
                </CategoryPill>
              ) : null}
            </CardHeaderRow>

            <CardDescription>{project.description}</CardDescription>

            <TechPillsRow>
              {visibleTags.map((tag) => (
                <ProjectTechPill key={tag} tag={tag} />
              ))}
              {extraTagsCount > 0 ? (
                <TechMorePill title={`${extraTagsCount} tecnologías adicionales`}>
                  {`+${extraTagsCount}`}
                </TechMorePill>
              ) : null}
            </TechPillsRow>
          </CardBody>

          <CardFooter>
            <DetailsButton type="button" onClick={handleDetailsClick}>
              <RiTerminalBoxLine size={14} aria-hidden="true" />
              <span>ver-detalles</span>
            </DetailsButton>

            {primaryDemo ? (
              primaryDemo.prod ? (
                <ActionLinkButton
                  as="a"
                  href={primaryDemo.linkProject}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={primaryDemo.alias || "ver-proyecto"}
                >
                  <span>{primaryDemo.alias || "ver-proyecto"}</span>
                  <RiExternalLinkLine size={14} aria-hidden="true" />
                </ActionLinkButton>
              ) : (
                <ActionLinkButton
                  type="button"
                  disabled
                  className="disabled"
                  title={primaryDemo.alias || "ver-proyecto"}
                >
                  <span>{primaryDemo.alias || "ver-proyecto"}</span>
                  <RiExternalLinkLine size={14} aria-hidden="true" />
                </ActionLinkButton>
              )
            ) : null}

            {githubRepo ? (
              githubRepo.prod ? (
                <GithubIconLink
                  href={githubRepo.linkProject}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={githubRepo.alias || "ver-repo"}
                  aria-label={`Repositorio GitHub de ${project.name}`}
                >
                  <RiGithubFill size={18} aria-hidden="true" />
                </GithubIconLink>
              ) : (
                <GithubIconLink
                  as="button"
                  type="button"
                  disabled
                  className="disabled"
                  title={githubRepo.alias || "ver-repo"}
                  aria-label={`Repositorio GitHub de ${project.name}`}
                >
                  <RiGithubFill size={18} aria-hidden="true" />
                </GithubIconLink>
              )
            ) : null}
          </CardFooter>
        </CardContentCol>
      </CardModelStyle>
    </ContainerCardProyecto>
  );
});

export default CardProyecto;
