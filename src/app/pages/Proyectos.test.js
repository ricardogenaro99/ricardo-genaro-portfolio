import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import {
  MemoryRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { PROJECTS } from "app/shared/utils/globalConsts";
import ProjectFile from "app/components/proyectos/components/ProjectFile";
import ProjectLinks from "app/components/proyectos/components/ProjectLinks";
import Proyectos from "./Proyectos";

let navigate;
let pathname;

const Probe = () => {
  navigate = useNavigate();
  pathname = useLocation().pathname;
  return null;
};

const renderProyectos = (route = "/proyectos") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <Probe />
      <Routes>
        <Route path="/proyectos/:slug?" element={<Proyectos />} />
      </Routes>
    </MemoryRouter>
  );

const getDetailsLink = (name) =>
  screen.getByRole("link", { name: `Ver detalles de ${name}` });
const getTitle = () => screen.getByRole("heading", { level: 1 });
const getFooter = () =>
  within(
    screen.getByRole("navigation", { name: "Navegación entre proyectos" })
  );
const getHeadings = () =>
  screen.getAllByRole("heading").map((heading) => heading.textContent);

// jsdom aplica los estilos de escritorio, donde la fila superior de filtros está
// oculta y por tanto no se encuentra por rol ni por nombre accesible
const getQuickBar = () =>
  document.querySelector('[aria-label="Filtros rápidos por tecnología"]');

describe("Proyectos page", () => {
  afterEach(() => {
    document.documentElement.scrollTop = 0;
    vi.restoreAllMocks();
  });

  test("solo los proyectos destacados muestran captura, y solo cargan de inmediato las de la primera pantalla", () => {
    const { container } = renderProyectos();

    const images = [...container.querySelectorAll("img")];
    expect(
      images.map((image) => [
        image.closest("article").querySelector("h3").textContent,
        image.getAttribute("loading"),
      ])
    ).toEqual([
      ["_kinpet", "eager"],
      ["_quena", "eager"],
      ["_genaro_space", "lazy"],
    ]);
  });

  test("renderiza workspace editorial, proyectos sin chrome falso ni scrollbars internos", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = renderProyectos();

    expect(
      screen.getByRole("heading", { level: 1, name: "Proyectos" })
    ).toBeInTheDocument();
    expect(screen.getByText("7 de 7 proyectos")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "// proyectos destacados" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "// más proyectos" })
    ).toBeInTheDocument();

    expect(
      [...container.querySelectorAll("article h3")].map(
        (heading) => heading.textContent
      )
    ).toEqual([
      "_kinpet",
      "_quena",
      "_genaro_space",
      "_aws-cdk-nestjs",
      "_scaffolder",
      "_workfast",
      "_inicip",
    ]);
    expect(
      screen
        .getByRole("img", { name: /^Portada de genaro-space/ })
        .getAttribute("src")
    ).toContain("genaro-space-home.webp");

    // Sin badges/chrome falso tipo macOS o overlay viejo
    expect(screen.queryByText("FEATURED")).toBeNull();
    expect(screen.queryByText(/~\/projects\//i)).toBeNull();
    expect(container.querySelector(".icons-tag")).toBeNull();

    // Sin etiqueta "Destacado" y con todas las tecnologías como texto
    expect(screen.queryByText("Destacado")).toBeNull();
    expect(
      PROJECTS.map(({ name }) => {
        const row = screen.getByRole("heading", { name }).closest("article");
        const tech = [...row.querySelectorAll("p")].pop();
        return [name, tech.textContent];
      })
    ).toEqual([
      [
        "_kinpet",
        "Next.js, React, TypeScript, PostgreSQL (Neon), Prisma, Tailwind CSS, Playwright, Vercel",
      ],
      [
        "_quena",
        "React, Node JS, TypeScript, Hono v4, PostgreSQL (Neon), Prisma, Zod, Turborepo, Playwright, Vercel",
      ],
      [
        "_genaro_space",
        "Astro, Obsidian, TypeScript, Tailwind CSS, Zod, Pagefind, Vercel",
      ],
      [
        "_aws-cdk-nestjs",
        "Amazon Web Services, AWS CDK, NestJS, TypeScript, Node JS, DynamoDB",
      ],
      ["_scaffolder", "Node JS, TypeScript, Commander, Zod, Vitest"],
      [
        "_workfast",
        "Next.js, React, TypeScript, Tailwind CSS, PostgreSQL (Neon), Prisma",
      ],
      ["_inicip", "React, styled-components, Jest"],
    ]);

    // Sin scrollbars internos en las tarjetas de proyecto
    const paragraphs = container.querySelectorAll("article p");
    expect(paragraphs.length).toBeGreaterThanOrEqual(7);
    paragraphs.forEach((paragraph) => {
      const style = window.getComputedStyle(paragraph);
      expect(["auto", "scroll", "hidden"]).not.toContain(style.overflowY);
      expect(["", "none"]).toContain(style.webkitLineClamp || "");
    });

    expect(errorSpy).not.toHaveBeenCalled();
  });

  test.each([
    ["_genaro_space", [["ver-sitio", "https://genaro-space.vercel.app/"]]],
    ["_quena", [["ver-proyecto", "https://quena-pe.vercel.app"]]],
    ["_workfast", [["ver-sitio", "https://workfast.vercel.app"]]],
    ["_kinpet", [["ver-sitio", "https://kinpet.vercel.app"]]],
    [
      "_aws-cdk-nestjs",
      [
        [
          "ver-repo",
          "https://github.com/ricardogenaro99/aws-cdk-nestjs-archetype-template",
        ],
      ],
    ],
    [
      "_scaffolder",
      [
        [
          "ver-npm",
          "https://www.npmjs.com/package/@ricardogenaro99/scaffolder",
        ],
        ["ver-repo", "https://github.com/ricardogenaro99/cli-scaffolder"],
      ],
    ],
    ["_inicip", [["ver-proyecto", "https://freelance-inicip.vercel.app"]]],
  ])("%s conserva todas sus acciones en la lista", (name, expectedLinks) => {
    renderProyectos();

    const row = within(
      screen.getByRole("heading", { name }).closest("article")
    );
    const { slug } = PROJECTS.find((project) => project.name === name);
    expect(getDetailsLink(name)).toHaveTextContent("Ver detalles");
    expect(
      row
        .getAllByRole("link")
        .map((link) => [link.textContent, link.getAttribute("href")])
    ).toEqual([["Ver detalles", `/proyectos/${slug}`], ...expectedLinks]);
  });

  test("cada acción tiene un nombre accesible distinto", () => {
    renderProyectos();

    const names = [
      ...document.querySelectorAll("article button, article a"),
    ].map((action) => action.getAttribute("aria-label"));
    expect(names).toHaveLength(15);
    expect(new Set(names).size).toBe(names.length);
  });

  test("un enlace sin publicar se anuncia como no disponible y no es interactivo", () => {
    render(
      <ProjectLinks
        project={{
          name: "_prueba",
          projects: [{ linkProject: "https://ejemplo.test", prod: false }],
        }}
      />
    );

    expect(
      screen.getByText("ver-proyecto (no disponible)").closest("a, button")
    ).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });

  test("_inicip enlaza a su sitio publicado también desde su archivo", () => {
    renderProyectos("/proyectos/inicip");

    const link = screen.getByRole("link", { name: "ver-proyecto de _inicip" });
    expect(link).toHaveAttribute("href", "https://freelance-inicip.vercel.app");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.queryByText(/no disponible/)).toBeNull();
  });

  test("en escritorio la fila superior de filtros queda fuera del árbol accesible y el panel lateral no", () => {
    renderProyectos();

    expect(getQuickBar()).toHaveAttribute("role", "group");
    expect(getQuickBar()).not.toBeVisible();
    expect(screen.queryByRole("group")).toBeNull();
    expect(screen.getAllByRole("checkbox")).toHaveLength(5);
  });

  test("los filtros arrancan sin selección, muestran solo lo elegido y se sincronizan con el panel lateral", () => {
    const { container } = renderProyectos();

    const quickScope = within(getQuickBar());
    const getFilterCheckbox = (id) => document.getElementById(id);
    const getQuickChip = (label) =>
      quickScope.getByText(label, { selector: "button" });
    const getProjects = () =>
      [...container.querySelectorAll("article h3")].map(
        (heading) => heading.textContent
      );
    // En escritorio solo es accesible el del panel lateral
    const queryReset = () =>
      screen.queryByRole("button", { name: "Restablecer" });
    const queryQuickReset = () => quickScope.queryByText("Restablecer");

    // Entrada: ninguno seleccionado y los 7 proyectos visibles
    quickScope
      .getAllByRole("button", { hidden: true })
      .forEach((chip) => expect(chip).toHaveAttribute("aria-pressed", "false"));
    screen
      .getAllByRole("checkbox")
      .forEach((checkbox) => expect(checkbox).not.toBeChecked());
    expect(getProjects()).toHaveLength(7);
    expect(screen.getByText("7 de 7 proyectos")).toBeInTheDocument();
    expect(queryReset()).toBeNull();
    expect(queryQuickReset()).toBeNull();

    // Uno: solo los proyectos que usan esa tecnología
    fireEvent.click(getQuickChip("AWS"));
    expect(getQuickChip("AWS")).toHaveAttribute("aria-pressed", "true");
    expect(getFilterCheckbox("aws")).toBeChecked();
    expect(getQuickChip("React")).toHaveAttribute("aria-pressed", "false");
    expect(getFilterCheckbox("react")).not.toBeChecked();
    expect(getProjects()).toEqual(["_aws-cdk-nestjs"]);
    expect(screen.getByText("1 proyecto filtrado")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /destacado/ })).toBeNull();
    expect(
      screen.getByRole("heading", { name: "// proyecto" })
    ).toBeInTheDocument();

    // Varios suman (OR), también desde el panel lateral
    fireEvent.click(getFilterCheckbox("astro"));
    expect(getQuickChip("Astro")).toHaveAttribute("aria-pressed", "true");
    expect(getProjects()).toEqual(["_genaro_space", "_aws-cdk-nestjs"]);
    expect(screen.getByText("2 proyectos filtrados")).toBeInTheDocument();
    expect(queryReset()).toBeInTheDocument();
    expect(queryQuickReset()).toBeInTheDocument();

    // Quitarlos todos a mano vuelve a mostrar los 7
    fireEvent.click(getFilterCheckbox("aws"));
    expect(getProjects()).toEqual(["_genaro_space"]);
    expect(
      screen.getByRole("heading", { name: "// proyecto destacado" })
    ).toBeInTheDocument();
    fireEvent.click(getQuickChip("Astro"));
    expect(getProjects()).toHaveLength(7);
    expect(screen.getByText("7 de 7 proyectos")).toBeInTheDocument();
    expect(queryReset()).toBeNull();
    expect(queryQuickReset()).toBeNull();
    expect(screen.queryByText("No se encontraron proyectos")).toBeNull();

    // Restablecer limpia la selección en ambos controles, desde cualquiera
    fireEvent.click(getQuickChip("Astro"));
    fireEvent.click(queryQuickReset());
    expect(getFilterCheckbox("astro")).not.toBeChecked();
    expect(getProjects()).toHaveLength(7);
    fireEvent.click(getQuickChip("React"));
    fireEvent.click(getQuickChip("Astro"));
    fireEvent.click(queryReset());
    ["React", "Astro"].forEach((label) =>
      expect(getQuickChip(label)).toHaveAttribute("aria-pressed", "false")
    );
    ["react", "astro"].forEach((id) =>
      expect(getFilterCheckbox(id)).not.toBeChecked()
    );
    expect(getProjects()).toHaveLength(7);
    expect(screen.getByText("7 de 7 proyectos")).toBeInTheDocument();
    expect(queryReset()).toBeNull();
    expect(queryQuickReset()).toBeNull();
    expect(
      screen.getByRole("heading", { name: "// proyectos destacados" })
    ).toBeInTheDocument();
  });

  test("ofrece solo los filtros previstos y cada uno devuelve sus proyectos", () => {
    const { container } = renderProyectos();
    const chips = within(getQuickBar()).getAllByRole("button", {
      hidden: true,
    });

    const results = chips.map((chip) => {
      // Deja activo solo este filtro y luego lo desactiva
      fireEvent.click(chip);
      expect(chip).toHaveAttribute("aria-pressed", "true");
      const names = [...container.querySelectorAll("article h3")].map(
        (heading) => heading.textContent
      );
      fireEvent.click(chip);
      return [chip.textContent, names];
    });

    expect(results).toEqual([
      ["React", ["_kinpet", "_quena", "_workfast", "_inicip"]],
      ["Node JS", ["_quena", "_aws-cdk-nestjs", "_scaffolder"]],
      [
        "TypeScript",
        [
          "_kinpet",
          "_quena",
          "_genaro_space",
          "_aws-cdk-nestjs",
          "_scaffolder",
          "_workfast",
        ],
      ],
      ["AWS", ["_aws-cdk-nestjs"]],
      ["Astro", ["_genaro_space"]],
    ]);
  });

  test("el enlace y la fila abren el archivo del proyecto; el texto seleccionado y los demás enlaces no", () => {
    renderProyectos();

    fireEvent.click(getDetailsLink("_quena"));
    expect(pathname).toBe("/proyectos/quena");
    expect(getTitle()).toHaveTextContent("_quena");

    act(() => navigate(-1));
    fireEvent.click(screen.getByText(/^Plataforma de empleo donde/));
    expect(pathname).toBe("/proyectos/workfast");

    act(() => navigate(-1));
    fireEvent.click(
      screen.getByRole("link", { name: "ver-sitio de _genaro_space" })
    );
    expect(pathname).toBe("/proyectos");

    vi.spyOn(window, "getSelection").mockReturnValue("texto");
    fireEvent.click(screen.getByText(/^Plataforma de empleo donde/));
    expect(pathname).toBe("/proyectos");
  });

  test("_quena muestra su ficha, recorrido, decisiones, tecnologías, enlaces y captura", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    renderProyectos("/proyectos/quena");

    expect(getHeadings()).toEqual([
      "_quena",
      "// cómo viaja una compra",
      "// decisiones",
      "// tecnologías",
    ]);
    expect(
      screen.getByText(
        "Plataforma de conciertos · Diseño y desarrollo full stack · 2023 - 2026"
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Los fans compran entradas y los locales gestionan sus salas, todo en un solo dominio."
      )
    ).toBeInTheDocument();

    const steps = [...document.querySelectorAll("ol > li")];
    expect(
      steps.map((step) => [
        step.querySelector("strong").textContent,
        step.querySelector("span:not([aria-hidden])").textContent,
      ])
    ).toEqual([
      ["Portal de fans", "React 18"],
      ["API", "Hono v4"],
      ["Base de datos", "Neon PostgreSQL"],
    ]);
    // Una flecha entre pasos, ninguna tras el último
    expect(
      steps.map((step) => step.querySelectorAll('[aria-hidden="true"]').length)
    ).toEqual([1, 1, 0]);

    expect(screen.getByText("Sin sobreventa.").parentElement).toHaveTextContent(
      "Sin sobreventa. Cada compra bloquea el evento mientras revisa el aforo."
    );
    expect(
      screen.getByText(
        "React, Node JS, TypeScript, Hono v4, PostgreSQL (Neon), Prisma, Zod, Turborepo, Playwright, Vercel"
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "ver-proyecto de _quena" })
    ).toHaveAttribute("href", "https://quena-pe.vercel.app");
    expect(
      screen.getByRole("img", { name: /^Portada de Quena/ })
    ).toHaveAttribute("height", "1560");
    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("un proyecto sin recorrido omite esa sección", () => {
    renderProyectos("/proyectos/inicip");

    expect(getHeadings()).toEqual([
      "_inicip",
      "// decisiones",
      "// tecnologías",
    ]);
    expect(document.querySelector("article ol")).toBeNull();
  });

  // Hoy todos los proyectos tienen decisiones: se prueba con una copia sin ellas
  test("un proyecto sin decisiones omite esa sección", () => {
    const quena = PROJECTS.find(({ slug }) => slug === "quena");
    render(
      <MemoryRouter>
        <ProjectFile project={{ ...quena, decisions: undefined }} />
      </MemoryRouter>
    );

    expect(getHeadings()).toEqual([
      "_quena",
      `// ${quena.flow.title}`,
      "// tecnologías",
    ]);
  });

  test.each(["aws-cdk-nestjs", "scaffolder"])(
    "%s no tiene captura y pasa de los enlaces al pie, sin hueco",
    (slug) => {
      renderProyectos(`/proyectos/${slug}`);

      expect(document.querySelector("article img")).toBeNull();
      const footer = screen.getByRole("navigation", {
        name: "Navegación entre proyectos",
      });
      expect(
        within(footer.previousSibling).getByText("ver-repo")
      ).toBeInTheDocument();
    }
  );

  test.each(PROJECTS)(
    "$name tiene un único h1, encabezados sin saltos y sus pestañas",
    ({ slug, name }) => {
      renderProyectos(`/proyectos/${slug}`);

      expect(getTitle()).toHaveTextContent(name);
      expect(
        screen.getAllByRole("heading").map((heading) => heading.tagName)
      ).toEqual([
        "H1",
        ...getHeadings()
          .slice(1)
          .map(() => "H2"),
      ]);

      // Actual en la pestaña, en la barra móvil (oculta en escritorio) y en el
      // árbol de archivos, que sustituye a los filtros
      const current = [...document.querySelectorAll('[aria-current="page"]')];
      expect(current.map((link) => link.textContent)).toEqual([
        `${name}.md`,
        `${name}.md`,
        `${name}.md`,
      ]);
      const tree = screen.getByRole("navigation", {
        name: "Archivos de proyectos",
      });
      expect(
        within(tree)
          .getAllByRole("link")
          .map((link) => link.textContent)
      ).toEqual(PROJECTS.map((project) => `${project.name}.md`));
      expect(screen.queryByRole("checkbox")).toBeNull();
    }
  );

  test("la lista solo abre la pestaña proyectos.json", () => {
    renderProyectos();

    expect(
      screen
        .getAllByRole("link", { name: /\.(json|md)$/ })
        .map((link) => link.textContent)
    ).toEqual(["proyectos.json"]);
  });

  test("la × de la pestaña cierra el archivo y vuelve a la lista como los demás enlaces", () => {
    renderProyectos();
    const page = document.documentElement;
    expect(screen.queryByRole("link", { name: /^Cerrar/ })).toBeNull();

    fireEvent.click(document.getElementById("react"));
    page.scrollTop = 420;
    fireEvent.click(getDetailsLink("_quena"));

    const close = screen.getByRole("link", { name: /^Cerrar/ });
    expect(close).toHaveAccessibleName("Cerrar _quena.md");
    expect(close).toHaveAttribute("href", "/proyectos");
    // Junto al enlace de la pestaña, no dentro de él
    expect(close.parentElement.closest("a")).toBeNull();
    expect(close.previousSibling).toHaveAttribute("aria-current", "page");

    fireEvent.click(close);
    expect(pathname).toBe("/proyectos");
    expect(page.scrollTop).toBe(420);
    expect(getDetailsLink("_quena")).toHaveFocus();
    expect(document.getElementById("react")).toBeChecked();
  });

  test("siguiente recorre todos los proyectos en orden y vuelve al primero", () => {
    renderProyectos("/proyectos/kinpet");

    [...PROJECTS.slice(1), PROJECTS[0]].forEach(({ name, slug }) => {
      fireEvent.click(
        getFooter().getByRole("link", { name: `siguiente: ${name}.md` })
      );
      expect(pathname).toBe(`/proyectos/${slug}`);
      expect(getTitle()).toHaveTextContent(name);
      expect(getTitle()).toHaveFocus();
    });
  });

  test("al volver se conservan los filtros y el scroll, y el foco va a Ver detalles", () => {
    const { container } = renderProyectos();
    const page = document.documentElement;

    fireEvent.click(document.getElementById("react"));
    page.scrollTop = 420;

    // Con el enlace de vuelta
    fireEvent.click(getDetailsLink("_quena"));
    expect(page.scrollTop).toBe(0);
    expect(getTitle()).toHaveFocus();
    expect(getTitle()).toHaveAttribute("tabindex", "-1");
    page.scrollTop = 90;
    fireEvent.click(getFooter().getByRole("link", { name: "proyectos.json" }));
    expect(pathname).toBe("/proyectos");
    expect(page.scrollTop).toBe(420);
    expect(getDetailsLink("_quena")).toHaveFocus();
    expect(document.getElementById("react")).toBeChecked();
    expect(container.querySelectorAll("article")).toHaveLength(4);

    // Con Atrás, y otra posición al ir Adelante
    fireEvent.click(getDetailsLink("_workfast"));
    act(() => navigate(-1));
    expect(page.scrollTop).toBe(420);
    expect(getDetailsLink("_workfast")).toHaveFocus();
    page.scrollTop = 600;
    act(() => navigate(1));
    expect(page.scrollTop).toBe(0);
    act(() => navigate(-1));
    expect(page.scrollTop).toBe(600);

    // Si el filtro oculta el proyecto del que se viene, el foco va al título
    act(() => navigate("/proyectos/genaro-space"));
    act(() => navigate(-1));
    expect(getTitle()).toHaveTextContent("Proyectos");
    expect(getTitle()).toHaveFocus();
  });

  test.each(["/proyectos", "/proyectos/quena"])(
    "%s no mueve el foco en la carga inicial",
    (route) => {
      renderProyectos(route);
      expect(document.body).toHaveFocus();
    }
  );

  test("un archivo de proyecto ofrece en móvil pasar directamente a otro", () => {
    renderProyectos("/proyectos/kinpet");
    const bar = () =>
      within(document.querySelector('[aria-label="Cambiar de proyecto"]'));

    const links = bar().getAllByRole("link", { hidden: true });
    expect(links).toHaveLength(PROJECTS.length);

    fireEvent.click(links[PROJECTS.length - 1]);

    const last = PROJECTS[PROJECTS.length - 1];
    expect(pathname).toBe(`/proyectos/${last.slug}`);
    expect(getTitle()).toHaveTextContent(last.name);
  });

  test("un proyecto desconocido muestra el error 404", () => {
    renderProyectos("/proyectos/no-existe");
    expect(getTitle()).toHaveTextContent("Error 404, página no encontrada");
  });

  test.each([
    ["genaro-space", "genaro-space-home"],
    ["quena", "quena"],
    ["workfast", "workfast"],
    ["kinpet", "kinpet"],
    ["inicip", "inicip"],
  ])("%s declara las dimensiones reales de su captura", (slug, file) => {
    const { image } = PROJECTS.find((project) => project.slug === slug);
    // Cabecera WebP con pérdida (VP8)
    const bytes = readFileSync(`src/app/assets/proyectos/${file}.webp`);
    expect(image).toEqual({
      width: bytes.readUInt16LE(26) % 0x4000,
      height: bytes.readUInt16LE(28) % 0x4000,
    });
  });
});
