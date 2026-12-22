import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SobreMi from "app/pages/SobreMi";

const getActiveTabs = (route) => {
  render(
    <MemoryRouter initialEntries={[route]}>
      <SobreMi />
    </MemoryRouter>
  );
  return screen
    .getAllByRole("link", { hidden: true })
    .filter((link) => link.getAttribute("aria-current") === "page")
    .map((link) => link.textContent);
};

describe("EditorTabBar", () => {
  test.each([
    ["/sobre-mi", "SobreMi.md"],
    ["/sobre-mi/formacion-experiencia", "experiencia_laboral.md"],
    ["/sobre-mi/formacion-experiencia/", "experiencia_laboral.md"],
    ["/sobre-mi/formacion-experiencia#desconocido", "experiencia_laboral.md"],
    [
      "/sobre-mi/formacion-experiencia#formacion_academica",
      "formación_academica.md",
    ],
    ["/sobre-mi/aptitudes", "creativo.md"],
    ["/sobre-mi/aptitudes#analitico", "analítico.md"],
  ])("%s activa solo %s", (route, tab) => {
    expect(getActiveTabs(route)).toEqual([tab]);
  });

  test("una ruta desconocida no activa ninguna pestaña", () => {
    expect(getActiveTabs("/sobre-mi/no-existe")).toEqual([]);
  });
});
