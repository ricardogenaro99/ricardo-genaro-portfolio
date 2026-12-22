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
      "formación_académica.md",
    ],
    ["/sobre-mi/aptitudes", "stack.md"],
    ["/sobre-mi/aptitudes#stack", "stack.md"],
    ["/sobre-mi/aptitudes#creativo", "stack.md"],
    ["/sobre-mi/aptitudes#analitico", "stack.md"],
  ])("%s activa solo %s", (route, tab) => {
    expect(getActiveTabs(route)).toEqual([tab]);
  });

  test("las pestañas solo muestran el icono del archivo, sin botón de cerrar", () => {
    getActiveTabs("/sobre-mi");
    const tab = screen.getByText("SobreMi.md", { selector: "a[aria-current] *" });

    expect(tab.closest("a").querySelectorAll("svg")).toHaveLength(1);
    expect(document.querySelector(".close-icon")).toBeNull();
  });

  test("una ruta desconocida no activa ninguna pestaña", () => {
    expect(getActiveTabs("/sobre-mi/no-existe")).toEqual([]);
  });
});
