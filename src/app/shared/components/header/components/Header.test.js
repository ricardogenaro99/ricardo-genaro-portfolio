import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import Header from "./Header";

let navigate;

const Probe = () => {
  navigate = useNavigate();
  return null;
};

const renderHeader = () =>
  render(
    <MemoryRouter initialEntries={["/sobre-mi", "/proyectos"]} initialIndex={1}>
      <Probe />
      <Header />
    </MemoryRouter>
  );

// jsdom aplica los estilos de escritorio, donde el botón está oculto y no se
// encuentra por rol
const openMenu = () => fireEvent.click(screen.getByLabelText("Abrir menú"));
const expectClosed = () =>
  expect(screen.getByLabelText("Abrir menú")).toHaveAttribute(
    "aria-expanded",
    "false"
  );

describe("Header: menú móvil", () => {
  afterEach(() => {
    delete window.matchMedia;
  });

  test("se cierra al cambiar de ruta, con el nombre o con Atrás", () => {
    renderHeader();

    openMenu();
    fireEvent.click(screen.getByRole("link", { name: "ricardo-genaro" }));
    expectClosed();

    openMenu();
    act(() => navigate(-1));
    expectClosed();
  });

  test("se cierra al superar el ancho de tableta y suelta el listener", () => {
    let listener;
    const query = {
      addEventListener: vi.fn((_, callback) => (listener = callback)),
      removeEventListener: vi.fn(),
    };
    window.matchMedia = vi.fn(() => query);
    const { unmount } = renderHeader();
    expect(window.matchMedia).toHaveBeenCalledWith("(max-width: 830px)");

    openMenu();
    act(() => listener({ matches: true }));
    expect(screen.getByLabelText("Cerrar menú")).toBeInTheDocument();

    act(() => listener({ matches: false }));
    expectClosed();

    unmount();
    expect(query.removeEventListener).toHaveBeenCalledWith("change", listener);
  });
});
