import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import Main from "./Main";

let navigate;

const Probe = () => {
  navigate = useNavigate();
  return null;
};

const renderMain = (route = "/proyectos") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <Probe />
      <Main />
    </MemoryRouter>
  );

const getTitle = () => screen.getByRole("heading", { level: 1 });
const getDetailsLink = () =>
  screen.getByRole("link", { name: "Ver detalles de _quena" });

// Como el navegador: la actualización llega después, no dentro de la llamada
let ready;
const mockViewTransition = () => {
  const updates = [];
  document.startViewTransition = vi.fn((update) => {
    updates.push(update);
    ready = { catch: vi.fn() };
    return { ready };
  });
  return () => act(() => updates.splice(0).forEach((update) => update()));
};

describe("Transición entre la lista de proyectos y sus archivos", () => {
  afterEach(() => {
    delete document.startViewTransition;
    delete window.matchMedia;
    document.documentElement.scrollTop = 0;
    vi.restoreAllMocks();
  });

  test("abre y cierra el archivo dentro de una transición, con scroll y foco", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const flush = mockViewTransition();
    renderMain();
    const page = document.documentElement;
    page.scrollTop = 420;

    fireEvent.click(getDetailsLink());
    expect(document.startViewTransition).toHaveBeenCalledTimes(1);
    expect(ready.catch).toHaveBeenCalled();
    // La vista anterior sigue hasta que el navegador la ha fotografiado
    expect(getTitle()).toHaveTextContent("Proyectos");
    flush();
    expect(getTitle()).toHaveTextContent("_quena");
    expect(getTitle()).toHaveFocus();
    expect(page.scrollTop).toBe(0);

    act(() => navigate(-1));
    flush();
    expect(document.startViewTransition).toHaveBeenCalledTimes(2);
    expect(page.scrollTop).toBe(420);
    expect(getDetailsLink()).toHaveFocus();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("con varias navegaciones seguidas queda la última", () => {
    const flush = mockViewTransition();
    renderMain();

    act(() => navigate("/proyectos/quena"));
    act(() => navigate("/proyectos/kinpet"));
    flush();
    expect(getTitle()).toHaveTextContent("_kinpet");

    act(() => navigate("/proyectos/quena"));
    act(() => navigate("/contactame"));
    const title = getTitle().textContent;
    flush();
    expect(getTitle()).toHaveTextContent(title);
    expect(screen.queryByRole("link", { name: "proyectos.json" })).toBeNull();
  });

  test("con movimiento reducido cambia al momento y sin transición", () => {
    mockViewTransition();
    window.matchMedia = vi.fn((query) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      // Las usan el acordeón del panel lateral y el menú
      addListener: vi.fn(),
      removeListener: vi.fn(),
    }));
    renderMain();

    fireEvent.click(getDetailsLink());

    expect(getTitle()).toHaveTextContent("_quena");
    expect(document.startViewTransition).not.toHaveBeenCalled();
  });

  test("las demás rutas no usan transición", () => {
    mockViewTransition();
    renderMain("/");

    act(() => navigate("/proyectos"));
    expect(getTitle()).toHaveTextContent("Proyectos");
    act(() => navigate("/sobre-mi"));
    act(() => navigate("/contactame"));

    expect(document.startViewTransition).not.toHaveBeenCalled();
  });

  test("sin soporte del navegador cambia al momento", () => {
    renderMain();

    fireEvent.click(getDetailsLink());

    expect(getTitle()).toHaveTextContent("_quena");
  });
});
