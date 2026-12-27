import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { URL_GITHUB } from "app/shared/utils/globalConsts";
import Hola from "./Hola";

describe("Llamadas a la acción de la portada", () => {
  test.each([
    ["ver-proyectos", "/proyectos"],
    ["contáctame", "/contactame"],
  ])("%s es un enlace que navega a %s", (name, path) => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<Hola />} />
          <Route path={path} element={<p>destino</p>} />
        </Routes>
      </MemoryRouter>
    );

    const link = screen.getByRole("link", { name });
    expect(link).toHaveAttribute("href", path);
    fireEvent.click(link);

    expect(screen.getByText("destino")).toBeInTheDocument();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});

test("la dirección de GitHub se lee entera y puede partirse tras las barras", () => {
  render(
    <MemoryRouter>
      <Hola />
    </MemoryRouter>
  );

  const link = screen.getByRole("link", { name: `"${URL_GITHUB}"` });
  expect(link).toHaveAttribute("href", URL_GITHUB);
  expect(link.querySelector("wbr").previousSibling).toHaveTextContent(/\/$/);
});
