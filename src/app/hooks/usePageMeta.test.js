import { readFileSync } from "node:fs";
import { act, render } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { PROJECTS } from "app/shared/utils/globalConsts";
import { PAGES_META, SITE_URL, usePageMeta } from "./usePageMeta";

let navigate;

const Probe = () => {
  usePageMeta();
  navigate = useNavigate();
  return null;
};

const renderAt = (route) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <Probe />
    </MemoryRouter>
  );

const getAttribute = (selector, name) =>
  document.head.querySelector(selector)?.getAttribute(name) ?? null;
const getDescription = () =>
  getAttribute('meta[name="description"]', "content");
const getCanonical = () => getAttribute('link[rel="canonical"]', "href");
const getRobots = () => getAttribute('meta[name="robots"]', "content");

describe("usePageMeta", () => {
  afterEach(() => {
    document.head.innerHTML = "";
  });

  test.each(PAGES_META)(
    "$path fija título, descripción y canonical",
    ({ path, title, description }) => {
      renderAt(path);

      expect(document.title).toBe(title);
      expect(getDescription()).toBe(description);
      expect(getCanonical()).toBe(`${SITE_URL}${path}`);
      expect(getRobots()).toBeNull();
    }
  );

  test("títulos y descripciones son distintos en cada ruta", () => {
    ["title", "description"].forEach((field) => {
      expect(new Set(PAGES_META.map((page) => page[field])).size).toBe(
        PAGES_META.length
      );
    });
  });

  test("la barra final apunta al canonical sin barra", () => {
    renderAt("/sobre-mi/");
    expect(getCanonical()).toBe(`${SITE_URL}/sobre-mi`);
  });

  test.each(["/no-existe", "/sobre-mi/no-existe", "/proyectos/no-existe"])(
    "%s aplica noindex y lo retira al salir",
    (route) => {
      renderAt(route);

      expect(document.title).toMatch(/no encontrada/i);
      expect(getRobots()).toBe("noindex");
      expect(getCanonical()).toBeNull();

      act(() => navigate("/proyectos"));

      expect(getRobots()).toBeNull();
      expect(getCanonical()).toBe(`${SITE_URL}/proyectos`);
      expect(
        document.head.querySelectorAll('meta[name="description"]')
      ).toHaveLength(1);
    }
  );

  test("cada proyecto tiene su propia ruta, título y descripción", () => {
    expect(
      PAGES_META.filter(({ path }) => path.startsWith("/proyectos/"))
    ).toEqual(
      PROJECTS.map(({ name, slug, summary }) => ({
        path: `/proyectos/${slug}`,
        title: `${name} | Proyectos de Ricardo Genaro`,
        description: summary,
      }))
    );
    expect(PROJECTS.map(({ slug }) => slug)).toEqual([
      "kinpet",
      "quena",
      "genaro-space",
      "aws-cdk-nestjs",
      "scaffolder",
      "workfast",
      "inicip",
    ]);
  });

  test("vercel.json y sitemap.xml cubren exactamente las rutas conocidas", () => {
    const paths = PAGES_META.map(({ path }) => path);
    const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8"));
    const sitemap = readFileSync("public/sitemap.xml", "utf8");

    // "/" lo resuelve el propio index.html, sin rewrite
    expect(["/", ...rewrites.map(({ source }) => source)]).toEqual(paths);
    expect(
      [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => loc)
    ).toEqual(paths.map((path) => `${SITE_URL}${path}`));
  });
});
