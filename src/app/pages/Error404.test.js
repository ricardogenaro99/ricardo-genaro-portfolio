import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Error404 from "./Error404";

const renderError = (props) =>
  render(
    <MemoryRouter initialEntries={["/no-existe"]}>
      <Error404 {...props} />
    </MemoryRouter>
  );

describe("Error404 page", () => {
  test("es un archivo abierto del editor con sus enlaces", () => {
    renderError();

    expect(screen.getByRole("link", { name: "404.md" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Error 404, página no encontrada"
    );
    expect(screen.getByRole("link", { name: "ir-al-inicio" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: "ver-proyectos" })).toHaveAttribute(
      "href",
      "/proyectos"
    );
  });

  test("con un mensaje propio no repite la navegación", () => {
    renderError({ message: "Seleccione un archivo." });

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Seleccione un archivo."
    );
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
