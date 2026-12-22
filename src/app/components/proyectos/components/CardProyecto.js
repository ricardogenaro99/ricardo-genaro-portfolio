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
  CardBody,
  CardContentCol,
  CardDescription,
  CardFooter,
  CardMedia,
  CardMeta,
  CardMetaFeatured,
  CardMetaSeparator,
  CardModelStyle,
  CardTitle,
  ContainerCardProyecto,
  DetailsButton,
  GithubIconLink,
  TechChipIcon,
  TechMorePill,
  TechPill,
  TechPillsRow,
} from "../styles/StyledComponents";

const READABLE_ICON_ACCENTS = {
  node: "#68A066",
  vercel: "#e5e9f0",
  postgresql: "#6fa8dc",
  zod: "#7aa2f7",
  obsidian: "#b084f5",
  angular: "#f05b72",
  typescript: "#5ca3f0",
};

export const getReadableTechAccent = (techInfo) => {
  if (!techInfo) return "#82aaff";
  if (READABLE_ICON_ACCENTS[techInfo.name]) {
    return READABLE_ICON_ACCENTS[techInfo.name];
  }
  return techInfo.bgColor || "#82aaff";
};

export const isGithubLink = (url) =>
  typeof url === "string" && url.toLowerCase().includes("github.com");

export const ProjectTechPill = ({ tag }) => {
  const techInfo = ICONS_TECH_MAP[tag];
  const iconAccent = getReadableTechAccent(techInfo);

  return (
    <TechPill>
      <TechChipIcon $color={iconAccent} aria-hidden="true">
        <TechIcon name={techInfo?.logo || tag} size={14} />
      </TechChipIcon>
      <span>{techInfo?.label || tag}</span>
    </TechPill>
  );
};

const CardProyecto = memo(
  ({ project, featured = false, layout = "vertical", onSelect }) => {
    const isSpotlight = layout === "spotlight";
    const tags = project.tags || [];
    const maxVisibleTags = featured || isSpotlight ? 5 : 4;
    const visibleTags = tags.slice(0, maxVisibleTags);
    const extraTagsCount = tags.length - visibleTags.length;

    const links = project.projects || [];
    const demos = links.filter((item) => !isGithubLink(item.linkProject));
    const githubRepo =
      links.find((item) => isGithubLink(item.linkProject)) || null;
    const category = project.metadata?.categoria || null;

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
      <ContainerCardProyecto data-layout={layout}>
        <CardModelStyle
          $featured={featured}
          $isSpotlight={isSpotlight}
          onClick={handleCardClick}
        >
          <CardMedia $isSpotlight={isSpotlight}>
            <ImageWithSkeleton
              src={project.linkImage || inProcessImage}
              alt={project.alt || project.name}
              loading={featured ? "eager" : "lazy"}
            />
          </CardMedia>

          <CardContentCol>
            <CardBody $isSpotlight={isSpotlight}>
              {featured || category ? (
                <CardMeta>
                  {featured ? (
                    <CardMetaFeatured>Destacado</CardMetaFeatured>
                  ) : null}
                  {featured && category ? (
                    <CardMetaSeparator aria-hidden="true">·</CardMetaSeparator>
                  ) : null}
                  {category ? <span>{category}</span> : null}
                </CardMeta>
              ) : null}

              <CardTitle $featured={featured} $isSpotlight={isSpotlight}>
                {project.name}
              </CardTitle>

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
                <span>Ver detalles</span>
              </DetailsButton>

              {demos.map((demo, index) =>
                demo.prod ? (
                  <ActionLinkButton
                    as="a"
                    key={`${demo.alias || "ver-proyecto"}-${index}`}
                    href={demo.linkProject}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={demo.alias || "ver-proyecto"}
                  >
                    <span>{demo.alias || "ver-proyecto"}</span>
                    <RiExternalLinkLine size={14} aria-hidden="true" />
                  </ActionLinkButton>
                ) : (
                  <ActionLinkButton
                    type="button"
                    key={`${demo.alias || "ver-proyecto"}-${index}`}
                    disabled
                    className="disabled"
                    title={demo.alias || "ver-proyecto"}
                  >
                    <span>{demo.alias || "ver-proyecto"}</span>
                    <RiExternalLinkLine size={14} aria-hidden="true" />
                  </ActionLinkButton>
                )
              )}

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
  }
);

export default CardProyecto;
