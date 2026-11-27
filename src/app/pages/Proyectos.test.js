import { fireEvent, render, screen, within } from "@testing-library/react";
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

  test("renderiza proyectos destacados y otros proyectos sin TechOverlay ni .icons-tag", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = renderProyectos();

    expect(
      screen.getByRole("heading", { name: "// proyectos destacados" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "// otros proyectos" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "_genaro_space" })
    ).toBeInTheDocument();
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

    expect(screen.getAllByText("FEATURED")).toHaveLength(2);
    expect(screen.getByText("Hono v4")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL (Neon)")).toBeInTheDocument();
    expect(screen.getByText("Turborepo")).toBeInTheDocument();
    expect(screen.getByText("+1")).toBeInTheDocument();

    expect(container.querySelector(".icons-tag")).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("abre ProjectDetailModal al hacer clic en ver-detalles con arquitectura, todas las tecnologías y todos los enlaces", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    renderProyectos();

    const detailsButtons = screen.getAllByRole("button", {
      name: /ver-detalles/i,
    });
    // _genaro_space es la primera tarjeta destacada
    fireEvent.click(detailsButtons[0]);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(document.body.style.overflow).toBe("hidden");

    const modalScope = within(dialog);
    expect(
      modalScope.getByText("~/proyectos/_genaro_space.json")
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
    ).toHaveAttribute("href", "https://genaro.space");
    expect(
      modalScope.getByRole("link", { name: /ver-repo/i })
    ).toHaveAttribute(
      "href",
      "https://github.com/ricardogenaro99/genaro-space"
    );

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
    expect(errorSpy).not.toHaveBeenCalled();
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

  test("filtra proyectos en tiempo real desde el sidebar y muestra todos al desactivar todos los filtros", () => {
    renderProyectos();

    const getFilterCheckbox = (id) => document.getElementById(id);

    // Desactivamos todos excepto Spring Boot
    fireEvent.click(getFilterCheckbox("react"));
    fireEvent.click(getFilterCheckbox("aws"));
    fireEvent.click(getFilterCheckbox("node"));
    fireEvent.click(getFilterCheckbox("astro"));
    fireEvent.click(getFilterCheckbox("obsidian"));

    expect(
      screen.queryByRole("heading", { name: "// proyectos destacados" })
    ).toBeNull();
    expect(
      screen.getByRole("heading", { name: "// otros proyectos" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_challenge-cart" })
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "_quena" })).toBeNull();
    expect(
      screen.queryByRole("heading", { name: "_genaro_space" })
    ).toBeNull();

    // Desactivamos el último filtro activo (springBoot): deben volver a mostrarse todos
    fireEvent.click(getFilterCheckbox("springBoot"));
    expect(
      screen.getByRole("heading", { name: "// proyectos destacados" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_genaro_space" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "_quena" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "_workfast" })
    ).toBeInTheDocument();

    // Activamos solo AWS (sin proyectos asociados): muestra estado vacío
    fireEvent.click(getFilterCheckbox("aws"));
    expect(
      screen.getByText("No se encontraron proyectos")
    ).toBeInTheDocument();
  });
});
