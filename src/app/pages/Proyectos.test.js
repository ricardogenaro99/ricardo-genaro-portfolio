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

  test("solo los proyectos destacados muestran captura, y la cargan de inmediato", () => {
    const { container } = renderProyectos();

    const images = [...container.querySelectorAll("img")];
    expect(images.map((image) => image.getAttribute("loading"))).toEqual([
      "eager",
      "eager",
    ]);
  });

  test("renderiza workspace editorial, proyectos sin chrome falso ni scrollbars internos", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = renderProyectos();

    expect(
      screen.getByRole("heading", { level: 1, name: "Proyectos" })
    ).toBeInTheDocument();
    expect(screen.getByText("5 de 5 proyectos")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "// proyectos destacados" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "// más proyectos" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "_genaro_space" })
    ).toBeInTheDocument();
    expect(
      screen
        .getByRole("img", { name: /^Portada de genaro-space/ })
        .getAttribute("src")
    ).toContain("genaro-space-home.webp");
    expect(screen.getByRole("heading", { name: "_quena" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_workfast" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_todo-app" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_inicip" })
    ).toBeInTheDocument();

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
        "_genaro_space",
        "Astro, Obsidian, TypeScript, Tailwind CSS, Zod, Pagefind, Vercel",
      ],
      [
        "_quena",
        "React, Node JS, TypeScript, Hono v4, PostgreSQL (Neon), Prisma, Zod, Turborepo, Playwright, Vercel",
      ],
      [
        "_workfast",
        "React, Node JS, Express, MongoDB, Firebase, Stripe, Material UI",
      ],
      ["_todo-app", "React, styled-components"],
      ["_inicip", "React, WordPress (API REST), styled-components"],
    ]);

    // Sin scrollbars internos en las tarjetas de proyecto
    const paragraphs = container.querySelectorAll("article p");
    expect(paragraphs.length).toBeGreaterThanOrEqual(5);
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
    [
      "_workfast",
      [
        ["ver-landing", "https://workfast-landing.vercel.app/"],
        ["ver-postulante", "https://workfast-postulate.vercel.app/"],
        ["ver-reclutador", "https://workfast-recruiter.vercel.app/"],
      ],
    ],
    [
      "_todo-app",
      [
        [
          "ver-proyecto",
          "https://todo-app-challenge-ricardogenaro.vercel.app/",
        ],
      ],
    ],
    ["_inicip", []],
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
    expect(names).toHaveLength(11);
    expect(new Set(names).size).toBe(names.length);
  });

  test("la demo no disponible de _inicip se anuncia como tal y no es interactiva, en la lista y en el detalle", () => {
    renderProyectos();

    const label = "ver-proyecto (no disponible)";
    const row = screen
      .getByRole("heading", { name: "_inicip" })
      .closest("article");
    expect(within(row).getByText(label).closest("a, button")).toBeNull();

    fireEvent.click(getDetailsLink("_inicip"));
    expect(getTitle()).toHaveTextContent("_inicip");
    expect(screen.getByText(label).closest("a, button")).toBeNull();
    expect(document.querySelector('a[target="_blank"]')).toBeNull();
  });

  test("en escritorio la fila superior de filtros queda fuera del árbol accesible y el panel lateral no", () => {
    renderProyectos();

    expect(getQuickBar()).toHaveAttribute("role", "group");
    expect(getQuickBar()).not.toBeVisible();
    expect(screen.queryByRole("group")).toBeNull();
    expect(screen.getAllByRole("checkbox")).toHaveLength(4);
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

    // Entrada: ninguno seleccionado y los 5 proyectos visibles
    quickScope
      .getAllByRole("button", { hidden: true })
      .forEach((chip) => expect(chip).toHaveAttribute("aria-pressed", "false"));
    screen
      .getAllByRole("checkbox")
      .forEach((checkbox) => expect(checkbox).not.toBeChecked());
    expect(getProjects()).toHaveLength(5);
    expect(screen.getByText("5 de 5 proyectos")).toBeInTheDocument();
    expect(queryReset()).toBeNull();
    expect(queryQuickReset()).toBeNull();

    // Uno: solo los proyectos que usan esa tecnología
    fireEvent.click(getQuickChip("Astro"));
    expect(getQuickChip("Astro")).toHaveAttribute("aria-pressed", "true");
    expect(getFilterCheckbox("astro")).toBeChecked();
    expect(getQuickChip("React")).toHaveAttribute("aria-pressed", "false");
    expect(getFilterCheckbox("react")).not.toBeChecked();
    expect(getProjects()).toEqual(["_genaro_space"]);
    expect(screen.getByText("1 proyecto filtrado")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "// proyecto destacado" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "// más proyectos" })
    ).toBeNull();

    // Varios suman (OR), también desde el panel lateral
    fireEvent.click(getFilterCheckbox("node"));
    expect(getQuickChip("Node JS")).toHaveAttribute("aria-pressed", "true");
    expect(getProjects()).toEqual(["_genaro_space", "_quena", "_workfast"]);
    expect(screen.getByText("3 proyectos filtrados")).toBeInTheDocument();
    expect(queryReset()).toBeInTheDocument();
    expect(queryQuickReset()).toBeInTheDocument();

    // Quitarlos todos a mano vuelve a mostrar los 5
    fireEvent.click(getFilterCheckbox("astro"));
    expect(getProjects()).toEqual(["_quena", "_workfast"]);
    fireEvent.click(getQuickChip("Node JS"));
    expect(getProjects()).toHaveLength(5);
    expect(screen.getByText("5 de 5 proyectos")).toBeInTheDocument();
    expect(queryReset()).toBeNull();
    expect(queryQuickReset()).toBeNull();
    expect(screen.queryByText("No se encontraron proyectos")).toBeNull();

    // Restablecer limpia la selección en ambos controles, desde cualquiera
    fireEvent.click(getQuickChip("Astro"));
    fireEvent.click(queryQuickReset());
    expect(getFilterCheckbox("astro")).not.toBeChecked();
    expect(getProjects()).toHaveLength(5);
    fireEvent.click(getQuickChip("React"));
    fireEvent.click(getQuickChip("Astro"));
    fireEvent.click(queryReset());
    ["React", "Astro"].forEach((label) =>
      expect(getQuickChip(label)).toHaveAttribute("aria-pressed", "false")
    );
    ["react", "astro"].forEach((id) =>
      expect(getFilterCheckbox(id)).not.toBeChecked()
    );
    expect(getProjects()).toHaveLength(5);
    expect(screen.getByText("5 de 5 proyectos")).toBeInTheDocument();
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
      ["React", ["_quena", "_workfast", "_todo-app", "_inicip"]],
      ["Node JS", ["_quena", "_workfast"]],
      ["TypeScript", ["_genaro_space", "_quena"]],
      ["Astro", ["_genaro_space"]],
    ]);
  });

  test("el enlace y la fila abren el archivo del proyecto; el texto seleccionado y los demás enlaces no", () => {
    renderProyectos();

    fireEvent.click(getDetailsLink("_quena"));
    expect(pathname).toBe("/proyectos/quena");
    expect(getTitle()).toHaveTextContent("_quena");

    act(() => navigate(-1));
    fireEvent.click(screen.getByText(/^Aplicación MERN/));
    expect(pathname).toBe("/proyectos/workfast");

    act(() => navigate(-1));
    fireEvent.click(
      screen.getByRole("link", { name: "ver-sitio de _genaro_space" })
    );
    expect(pathname).toBe("/proyectos");

    vi.spyOn(window, "getSelection").mockReturnValue("texto");
    fireEvent.click(screen.getByText(/^Aplicación MERN/));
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

  test("un proyecto sin recorrido ni decisiones omite esas secciones", () => {
    renderProyectos("/proyectos/todo-app");

    expect(getHeadings()).toEqual(["_todo-app", "// tecnologías"]);
    expect(document.querySelector("ol")).toBeNull();
  });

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

      // Actual en la pestaña y en el árbol de archivos, que sustituye a los filtros
      const current = [...document.querySelectorAll('[aria-current="page"]')];
      expect(current.map((link) => link.textContent)).toEqual([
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
    renderProyectos("/proyectos/genaro-space");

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

  test("un proyecto desconocido muestra el error 404", () => {
    renderProyectos("/proyectos/no-existe");
    expect(getTitle()).toHaveTextContent("Error 404, página no encontrada");
  });

  test.each([
    ["genaro-space", "genaro-space-home"],
    ["quena", "quena"],
    ["workfast", "workfast"],
    ["todo-app", "todo"],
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
