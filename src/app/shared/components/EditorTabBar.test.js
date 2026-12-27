import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SobreMi from "app/pages/SobreMi";
import EditorTabBar from "./EditorTabBar";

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

describe("EditorTabBar en móvil", () => {
  const renderBar = (props) => {
    const { container } = render(
      <MemoryRouter initialEntries={["/sobre-mi/aptitudes"]}>
        <EditorTabBar
          tabs={[
            { name: "SobreMi.md", path: "/sobre-mi" },
            { name: "stack.md", path: "/sobre-mi/aptitudes" },
          ]}
          {...props}
        />
      </MemoryRouter>
    );
    return container.firstChild;
  };

  const getMobileCss = (bar) => {
    const css = [...document.querySelectorAll("style")]
      .map((style) => style.textContent)
      .join("");
    return [...bar.classList]
      .map((name) => css.split(`@media (max-width:830px){.${name}{`)[1])
      .find(Boolean)
      .split("}")[0];
  };

  afterEach(() => vi.restoreAllMocks());

  test("se oculta salvo que la página la pida", () => {
    expect(getMobileCss(renderBar())).toContain("display:none");
    const mobileCss = getMobileCss(renderBar({ showOnMobile: true }));
    expect(mobileCss).toContain("height:45px");
    expect(mobileCss).not.toContain("display:none");
  });

  test("desplaza la barra hasta la pestaña activa", () => {
    vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockReturnValue(400);
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100);
    vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(300);

    expect(renderBar({ showOnMobile: true }).scrollLeft).toBe(300);
  });
});
