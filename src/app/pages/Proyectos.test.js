import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Proyectos from "./Proyectos";

const renderProyectos = () =>
  render(
    <MemoryRouter initialEntries={["/proyectos"]}>
      <Proyectos />
    </MemoryRouter>
  );

// jsdom aplica los estilos de escritorio, donde la fila superior de filtros está
// oculta y por tanto no se encuentra por rol ni por nombre accesible
const getQuickBar = () =>
  document.querySelector('[aria-label="Filtros rápidos por tecnología"]');

describe("Proyectos page", () => {
  afterEach(() => {
    document.body.style.overflow = "";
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
    expect(screen.getByText("6 de 6 proyectos")).toBeInTheDocument();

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
      screen.getByRole("img", { name: "_genaro_space" }).getAttribute("src")
    ).toContain("genaro-space-home.webp");
    expect(screen.getByRole("heading", { name: "_quena" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_workfast" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_todo-app" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_challenge-cart" })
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
      screen.getByText("React, Hono v4, PostgreSQL (Neon), Turborepo, Vercel")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Astro, Obsidian, TypeScript, Tailwind CSS, Zod, Vercel")
    ).toBeInTheDocument();

    // Sin scrollbars internos en las tarjetas de proyecto
    const paragraphs = container.querySelectorAll("article p");
    expect(paragraphs.length).toBeGreaterThanOrEqual(6);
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
    [
      "_challenge-cart",
      [
        [
          "ver-repo-frontend",
          "https://github.com/ricardogenaro99/cart-challenge-frontend",
        ],
        [
          "ver-repo-backend",
          "https://github.com/ricardogenaro99/cart-challenge-backend",
        ],
      ],
    ],
    ["_inicip", []],
  ])("%s conserva todas sus acciones en la lista", (name, expectedLinks) => {
    renderProyectos();

    const row = within(
      screen.getByRole("heading", { name }).closest("article")
    );
    expect(
      row.getByRole("button", { name: `Ver detalles de ${name}` })
    ).toHaveTextContent("Ver detalles");
    expect(
      row
        .queryAllByRole("link")
        .map((link) => [link.textContent, link.getAttribute("href")])
    ).toEqual(expectedLinks);
  });

  test("cada acción tiene un nombre accesible distinto", () => {
    renderProyectos();

    const names = [
      ...document.querySelectorAll("article button, article a"),
    ].map((action) => action.getAttribute("aria-label"));
    expect(names).toHaveLength(13);
    expect(new Set(names).size).toBe(names.length);
  });

  test("la demo no disponible de _inicip se anuncia como tal y no es interactiva, en la lista y en el detalle", () => {
    renderProyectos();

    const label = "ver-proyecto (no disponible)";
    const row = screen
      .getByRole("heading", { name: "_inicip" })
      .closest("article");
    expect(within(row).getByText(label).closest("a, button")).toBeNull();

    fireEvent.click(
      screen.getByRole("button", { name: "Ver detalles de _inicip" })
    );
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.getByText(label).closest("a, button")).toBeNull();
    expect(dialog.queryByRole("link")).toBeNull();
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

    // Entrada: ninguno seleccionado y los 6 proyectos visibles
    quickScope
      .getAllByRole("button", { hidden: true })
      .forEach((chip) => expect(chip).toHaveAttribute("aria-pressed", "false"));
    screen
      .getAllByRole("checkbox")
      .forEach((checkbox) => expect(checkbox).not.toBeChecked());
    expect(getProjects()).toHaveLength(6);
    expect(screen.getByText("6 de 6 proyectos")).toBeInTheDocument();
    expect(queryReset()).toBeNull();
    expect(queryQuickReset()).toBeNull();

    // Uno: solo los proyectos que usan esa tecnología
    fireEvent.click(getQuickChip("Spring Boot"));
    expect(getQuickChip("Spring Boot")).toHaveAttribute("aria-pressed", "true");
    expect(getFilterCheckbox("springBoot")).toBeChecked();
    expect(getQuickChip("React")).toHaveAttribute("aria-pressed", "false");
    expect(getFilterCheckbox("react")).not.toBeChecked();
    expect(getProjects()).toEqual(["_challenge-cart"]);
    expect(screen.getByText("1 proyecto filtrado")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "// proyectos destacados" })
    ).toBeNull();
    expect(
      screen.getByRole("heading", { name: "// proyecto" })
    ).toBeInTheDocument();

    // Varios suman (OR), también desde el panel lateral
    fireEvent.click(getFilterCheckbox("node"));
    expect(getQuickChip("Node JS")).toHaveAttribute("aria-pressed", "true");
    expect(getProjects()).toEqual(["_workfast", "_challenge-cart"]);
    expect(screen.getByText("2 proyectos filtrados")).toBeInTheDocument();
    expect(queryReset()).toBeInTheDocument();
    expect(queryQuickReset()).toBeInTheDocument();

    // Quitarlos todos a mano vuelve a mostrar los 6
    fireEvent.click(getFilterCheckbox("springBoot"));
    expect(getProjects()).toEqual(["_workfast"]);
    fireEvent.click(getQuickChip("Node JS"));
    expect(getProjects()).toHaveLength(6);
    expect(screen.getByText("6 de 6 proyectos")).toBeInTheDocument();
    expect(queryReset()).toBeNull();
    expect(queryQuickReset()).toBeNull();
    expect(screen.queryByText("No se encontraron proyectos")).toBeNull();

    // Restablecer limpia la selección en ambos controles, desde cualquiera
    fireEvent.click(getQuickChip("Astro"));
    fireEvent.click(queryQuickReset());
    expect(getFilterCheckbox("astro")).not.toBeChecked();
    expect(getProjects()).toHaveLength(6);
    fireEvent.click(getQuickChip("React"));
    fireEvent.click(getQuickChip("Astro"));
    fireEvent.click(queryReset());
    ["React", "Astro"].forEach((label) =>
      expect(getQuickChip(label)).toHaveAttribute("aria-pressed", "false")
    );
    ["react", "astro"].forEach((id) =>
      expect(getFilterCheckbox(id)).not.toBeChecked()
    );
    expect(getProjects()).toHaveLength(6);
    expect(screen.getByText("6 de 6 proyectos")).toBeInTheDocument();
    expect(queryReset()).toBeNull();
    expect(queryQuickReset()).toBeNull();
    expect(
      screen.getByRole("heading", { name: "// proyectos destacados" })
    ).toBeInTheDocument();
  });

  test("no ofrece AWS y cada filtro ofrecido devuelve al menos un proyecto", () => {
    const { container } = renderProyectos();
    const quickScope = within(getQuickBar());

    expect(quickScope.queryByText("AWS")).toBeNull();
    expect(document.getElementById("aws")).toBeNull();

    const chips = quickScope.getAllByRole("button", { hidden: true });
    expect(chips.length).toBeGreaterThan(0);

    chips.forEach((chip) => {
      // Deja activo solo este filtro y luego lo desactiva
      fireEvent.click(chip);
      expect(chip).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByText(/proyectos? filtrados?$/)).toBeInTheDocument();
      expect(container.querySelectorAll("article").length).toBeGreaterThan(0);
      expect(screen.queryByText("No se encontraron proyectos")).toBeNull();
      fireEvent.click(chip);
    });
  });

  test("abre ProjectDetailModal al hacer clic en Ver detalles con sus datos, todas las tecnologías y todos los enlaces", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    renderProyectos();

    const detailsButtons = screen.getAllByRole("button", {
      name: /ver detalles/i,
    });
    // _genaro_space es la primera tarjeta destacada
    fireEvent.click(detailsButtons[0]);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(document.body.style.overflow).toBe("hidden");

    const modalScope = within(dialog);
    expect(
      modalScope.getByText("~/proyectos/_genaro_space")
    ).toBeInTheDocument();
    expect(
      modalScope.getByRole("img", { name: "_genaro_space" })
    ).toBeInTheDocument();
    expect(modalScope.getByText("rol:")).toBeInTheDocument();
    expect(modalScope.getByText("tipo:")).toBeInTheDocument();
    expect(
      modalScope.getByText("Creator & Software Architect")
    ).toBeInTheDocument();
    expect(
      modalScope.getByText("Publicación Editorial & Digital Garden")
    ).toBeInTheDocument();
    expect(
      modalScope.getAllByText("Personal Publishing & AI Engineering").length
    ).toBeGreaterThanOrEqual(1);
    expect(
      modalScope.getByText(/Jardín digital multimedia y cuaderno editorial/i)
    ).toBeInTheDocument();
    // En el modal aparecen todas las tecnologías sin truncar
    expect(modalScope.getByText("tecnologías:").nextSibling).toHaveTextContent(
      "Astro, Obsidian, TypeScript, Tailwind CSS, Zod, Vercel"
    );
    expect(
      modalScope.getByRole("link", { name: /ver-sitio/i })
    ).toHaveAttribute("href", "https://genaro-space.vercel.app/");
    // El repo es privado: no debe enlazarse
    expect(modalScope.queryByRole("link", { name: /ver-repo/i })).toBeNull();

    // También verificamos que un proyecto con múltiples demos muestre todos sus enlaces
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();

    // _workfast es la tercera tarjeta (después de _genaro_space y _quena)
    fireEvent.click(detailsButtons[2]);
    const workfastDialog = within(screen.getByRole("dialog"));
    expect(
      workfastDialog.getByRole("link", { name: /ver-postulante/i })
    ).toBeInTheDocument();
    expect(
      workfastDialog.getByRole("link", { name: /ver-reclutador/i })
    ).toBeInTheDocument();

    // _challenge-cart enlaza sus dos repositorios públicos
    fireEvent.keyDown(window, { key: "Escape" });
    fireEvent.click(detailsButtons[4]);
    const cartDialog = within(screen.getByRole("dialog"));
    expect(
      cartDialog.getByRole("link", { name: /ver-repo-frontend/i })
    ).toHaveAttribute(
      "href",
      "https://github.com/ricardogenaro99/cart-challenge-frontend"
    );
    expect(
      cartDialog.getByRole("link", { name: /ver-repo-backend/i })
    ).toHaveAttribute(
      "href",
      "https://github.com/ricardogenaro99/cart-challenge-backend"
    );
    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("ProjectDetailModal retiene el foco con Tab y Shift+Tab y lo devuelve al cerrar", () => {
    renderProyectos();

    const detailsButton = screen.getAllByRole("button", {
      name: /ver detalles/i,
    })[2];
    detailsButton.focus();
    fireEvent.click(detailsButton);

    const dialog = screen.getByRole("dialog");
    const first = within(dialog).getByRole("button", {
      name: /cerrar detalles del proyecto/i,
    });
    const links = within(dialog).getAllByRole("link");
    const last = links[links.length - 1];

    // Desde el propio contenedor, en ambos sentidos
    expect(dialog).toHaveFocus();
    userEvent.tab({ shift: true });
    expect(last).toHaveFocus();
    dialog.focus();
    userEvent.tab();
    expect(first).toHaveFocus();

    // En los extremos cicla
    userEvent.tab({ shift: true });
    expect(last).toHaveFocus();
    userEvent.tab();
    expect(first).toHaveFocus();

    // Una vuelta completa nunca sale del diálogo
    for (let i = 0; i < 10; i++) {
      userEvent.tab();
      expect(dialog).toContainElement(document.activeElement);
    }

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(detailsButton).toHaveFocus();
  });

  test("cierra ProjectDetailModal con Escape, botón cerrar y clic fuera, restaurando scroll del body", () => {
    renderProyectos();

    // Abrir haciendo clic en el cuerpo de la fila (_quena)
    fireEvent.click(screen.getByRole("heading", { name: "_quena" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    // Cerrar con Escape
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).toBe("");

    // Reabrir y cerrar con botón ×
    fireEvent.click(screen.getByRole("heading", { name: "_quena" }));
    fireEvent.click(
      screen.getByRole("button", { name: /cerrar detalles del proyecto/i })
    );
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).toBe("");

    // Reabrir y cerrar con clic en backdrop
    fireEvent.click(screen.getByRole("heading", { name: "_quena" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.click(dialog.parentElement);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).toBe("");
  });
});
