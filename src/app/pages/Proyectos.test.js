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

describe("Proyectos page", () => {
  afterEach(() => {
    document.body.style.overflow = "";
    vi.restoreAllMocks();
  });

  test("solo los proyectos destacados cargan su imagen de inmediato", () => {
    const { container } = renderProyectos();

    const images = [...container.querySelectorAll("img")];
    expect(images.map((image) => image.getAttribute("loading"))).toEqual([
      "eager",
      "eager",
      "lazy",
      "lazy",
      "lazy",
      "lazy",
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

    // Indicador limpio de destacado y tech pills sin cajas anidadas
    expect(screen.getAllByText("Destacado")).toHaveLength(2);
    expect(screen.getByText("Hono v4")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL (Neon)")).toBeInTheDocument();
    expect(screen.getByText("Turborepo")).toBeInTheDocument();
    expect(screen.getByText("+1")).toBeInTheDocument();

    // Sin scrollbars internos en las tarjetas de proyecto
    const descriptions = container.querySelectorAll("article p");
    expect(descriptions.length).toBe(6);
    descriptions.forEach((paragraph) => {
      const overflowY = window.getComputedStyle(paragraph).overflowY;
      expect(overflowY).not.toBe("auto");
      expect(overflowY).not.toBe("scroll");
    });

    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("muestra todos los enlaces de demo de Workfast en la tarjeta", () => {
    renderProyectos();

    const workfastCard = screen
      .getByRole("heading", { name: "_workfast" })
      .closest("article");

    expect(
      within(workfastCard).getByRole("link", {
        name: /ver-workfast-postulate/i,
      })
    ).toHaveAttribute("href", "https://workfast-postulate.vercel.app/");
    expect(
      within(workfastCard).getByRole("link", {
        name: /ver-workfast-recruiter/i,
      })
    ).toHaveAttribute("href", "https://workfast-recruiter.vercel.app/");
  });

  test("barra de filtros rápidos sincronizada actualiza contador, adapta layout a 1 resultado spotlight y Restablecer todos restaura", () => {
    renderProyectos();

    const quickFiltersGroup = screen.getByRole("group", {
      name: /filtros rápidos por tecnología/i,
    });
    const quickScope = within(quickFiltersGroup);

    const getFilterCheckbox = (id) => document.getElementById(id);
    const getQuickChip = (label) =>
      quickScope.getByRole("button", { name: label });

    expect(
      screen.queryByRole("button", { name: /restablecer todos/i })
    ).toBeNull();

    ["React", "Node JS", "Spring Boot", "Astro", "Obsidian"].forEach(
      (label) => {
        expect(getQuickChip(label)).toHaveAttribute("aria-pressed", "true");
      }
    );

    // Desactivamos chips dejando solo Spring Boot -> 1 resultado en spotlight
    fireEvent.click(getQuickChip("React"));
    fireEvent.click(getQuickChip("Node JS"));
    fireEvent.click(getQuickChip("Astro"));
    fireEvent.click(getQuickChip("Obsidian"));

    expect(getQuickChip("React")).toHaveAttribute("aria-pressed", "false");
    expect(getFilterCheckbox("react")).not.toBeChecked();
    expect(getQuickChip("Spring Boot")).toHaveAttribute("aria-pressed", "true");
    expect(getFilterCheckbox("springBoot")).toBeChecked();

    expect(screen.getByText("1 proyecto filtrado")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /restablecer todos/i })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", { name: "// proyectos destacados" })
    ).toBeNull();
    expect(
      screen.getByRole("heading", { name: "// proyecto" })
    ).toBeInTheDocument();

    const spotlightCard = screen
      .getByRole("heading", { name: "_challenge-cart" })
      .closest("article");
    expect(spotlightCard).toHaveAttribute("data-layout", "spotlight");
    expect(screen.queryByRole("heading", { name: "_quena" })).toBeNull();
    expect(
      screen.queryByRole("heading", { name: "_genaro_space" })
    ).toBeNull();

    // Restablecer todos vuelve a mostrar los 6 proyectos y sincroniza chips + sidebar
    fireEvent.click(
      screen.getByRole("button", { name: /restablecer todos/i })
    );
    expect(screen.getByText("6 de 6 proyectos")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /restablecer todos/i })
    ).toBeNull();
    expect(getQuickChip("React")).toHaveAttribute("aria-pressed", "true");
    expect(getFilterCheckbox("react")).toBeChecked();
    expect(
      screen.getByRole("heading", { name: "// proyectos destacados" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_genaro_space" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "_quena" })).toBeInTheDocument();

    // También sincroniza desde checkboxes del sidebar al desactivar todos los filtros
    fireEvent.click(getFilterCheckbox("react"));
    fireEvent.click(getFilterCheckbox("node"));
    fireEvent.click(getFilterCheckbox("springBoot"));
    fireEvent.click(getFilterCheckbox("astro"));
    fireEvent.click(getFilterCheckbox("obsidian"));

    expect(screen.getByText("6 de 6 proyectos")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /restablecer todos/i })
    ).toBeInTheDocument();

    // Sin filtros activos se muestran todos los proyectos, no el estado vacío
    expect(screen.queryByText("No se encontraron proyectos")).toBeNull();

    // Activamos solo Node JS desde el sidebar: muestra únicamente su proyecto
    fireEvent.click(getFilterCheckbox("node"));
    expect(screen.getByText("1 proyecto filtrado")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_workfast" })
    ).toBeInTheDocument();
  });

  test("no ofrece AWS y cada filtro ofrecido devuelve al menos un proyecto", () => {
    const { container } = renderProyectos();
    const quickScope = within(
      screen.getByRole("group", { name: /filtros rápidos por tecnología/i })
    );

    expect(quickScope.queryByRole("button", { name: "AWS" })).toBeNull();
    expect(document.getElementById("aws")).toBeNull();

    const chips = quickScope.getAllByRole("button");
    expect(chips.length).toBeGreaterThan(0);
    chips.forEach((chip) => fireEvent.click(chip));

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

  test("abre ProjectDetailModal al hacer clic en Ver detalles con arquitectura, todas las tecnologías y todos los enlaces", () => {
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
      modalScope.getByRole("heading", { name: "// detalles & arquitectura" })
    ).toBeInTheDocument();
    expect(modalScope.getByText("rol")).toBeInTheDocument();
    expect(modalScope.getByText("tipo")).toBeInTheDocument();
    expect(modalScope.getByText("categoria")).toBeInTheDocument();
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
    // En el modal aparecen todas las tecnologías sin truncar (incluyendo Vercel)
    expect(modalScope.getByText("Vercel")).toBeInTheDocument();
    expect(modalScope.getByText("Zod")).toBeInTheDocument();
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
      workfastDialog.getByRole("link", { name: /ver-workfast-postulate/i })
    ).toBeInTheDocument();
    expect(
      workfastDialog.getByRole("link", { name: /ver-workfast-recruiter/i })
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

    // Abrir haciendo clic en el cuerpo de la card (_quena)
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
