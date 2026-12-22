import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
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
