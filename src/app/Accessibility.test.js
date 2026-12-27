import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "../App";

const renderRoute = (route) => {
  window.history.pushState({}, "", route);
  return render(<App />);
};

describe("Accesibilidad global", () => {
  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  test("el botón de menú anuncia su estado y controla la navegación", () => {
    renderRoute("/");

    // En escritorio el botón está oculto por CSS, por eso no se busca por rol
    const button = screen.getByLabelText("Abrir menú");
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(
      document.getElementById(button.getAttribute("aria-controls")).tagName
    ).toBe("NAV");

    const menuIcon = button.innerHTML;

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-label", "Cerrar menú");
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(button.innerHTML).not.toBe(menuIcon);
    expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true");

    fireEvent.click(screen.getByText("_proyectos"));
    expect(button).toHaveAttribute("aria-label", "Abrir menú");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button.innerHTML).toBe(menuIcon);
  });

  test("la navegación agrupa las secciones propias y deja el blog, externo, al final", () => {
    renderRoute("/");

    const nav = document.getElementById("menu-principal");
    expect(
      [...nav.children].map((section) =>
        [...section.querySelectorAll("a")].map((link) => link.textContent)
      )
    ).toEqual([["_hola", "_sobre_mi", "_proyectos", "_contactame"], ["_blog"]]);

    const blog = screen.getByRole("link", {
      name: "_blog (se abre en una pestaña nueva)",
    });
    expect(blog).toHaveAttribute("href", "https://genaro-space.vercel.app/");
    expect(blog).toHaveAttribute("target", "_blank");
    expect(blog).toHaveAttribute("rel", "noopener noreferrer");
    expect(blog.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  test("los enlaces sociales del pie tienen nombre accesible", () => {
    renderRoute("/");

    ["LinkedIn", "Instagram", "GitHub @ricardogenaro99"].forEach((name) => {
      const link = screen.getByRole("link", { name });
      expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    });
  });

  test.each([
    ["/", "Ricardo Genaro"],
    ["/sobre-mi", "Sobre mí"],
    ["/sobre-mi/formacion-experiencia", "Formación y experiencia"],
    ["/sobre-mi/aptitudes", "Stack"],
    ["/sobre-mi/no-existe", "Seleccione un archivo."],
    ["/proyectos", "Proyectos"],
    ["/proyectos/quena", "_quena"],
    ["/proyectos/no-existe", "Error 404, página no encontrada"],
    ["/contactame", "Contáctame"],
    ["/no-existe", "Error 404, página no encontrada"],
  ])("%s tiene un único h1", (route, name) => {
    renderRoute(route);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(name);
  });

  test.each(["/no-existe", "/proyectos/no-existe"])(
    "%s ofrece volver al inicio y a los proyectos",
    (route) => {
      renderRoute(route);

      const main = within(screen.getByRole("main"));
      expect(
        main
          .getAllByRole("link")
          .map((link) => [link.textContent, link.getAttribute("href")])
      ).toEqual([
        ["404.md", route],
        ["ir-al-inicio", "/"],
        ["ver-proyectos", "/proyectos"],
      ]);
    }
  );

  test("los números de línea y delimitadores de comentario son decorativos", () => {
    const { container } = renderRoute("/sobre-mi");

    [
      ".section-numbers",
      ".section-asterisco",
      ".init-comment",
      ".last-comment",
    ].forEach((selector) => {
      const elements = container.querySelectorAll(selector);
      expect(elements.length).toBeGreaterThan(0);
      elements.forEach((element) =>
        expect(element).toHaveAttribute("aria-hidden", "true")
      );
    });
    expect(
      screen.getByText(/Soy Tech Lead backend en Rimac Seguros/).closest("[aria-hidden]")
    ).toBeNull();
  });

  test("la vista de código de Contáctame no se expone y el formulario sí", () => {
    renderRoute("/contactame");

    expect(
      screen.getByText("addEventListener", { exact: false }).closest("[aria-hidden]")
    ).toHaveAttribute("aria-hidden", "true");
    expect(
      screen.getByLabelText(/_mensaje:/i).closest("[aria-hidden]")
    ).toBeNull();
  });

  test("los errores del formulario se asocian a su campo", () => {
    renderRoute("/contactame");

    const fields = [/_nombre:/i, /_email:/i, /_mensaje:/i].map((label) =>
      screen.getByLabelText(label)
    );
    const [nombre, email, mensaje] = fields;
    expect(nombre).not.toHaveAttribute("aria-describedby");
    expect(email).not.toHaveAttribute("aria-describedby");
    // El mensaje siempre se describe con su contador
    const countId = mensaje.getAttribute("aria-describedby");
    expect(document.getElementById(countId)).toHaveTextContent("0/2000");

    fireEvent.click(screen.getByRole("button", { name: "enviar-mensaje" }));

    expect(mensaje.getAttribute("aria-describedby").split(" ")).toContain(
      countId
    );
    const errorIds = fields.map(
      (field) => field.getAttribute("aria-describedby").split(" ")[0]
    );
    expect(new Set(errorIds).size).toBe(3);
    errorIds.forEach((id) =>
      expect(document.getElementById(id)).toHaveAttribute("role", "alert")
    );
  });
});
