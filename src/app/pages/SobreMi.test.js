import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import SobreMi from "./SobreMi";

const renderSobreMi = (route) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/sobre-mi/*" element={<SobreMi />} />
      </Routes>
    </MemoryRouter>
  );

describe("Sobre mí", () => {
  test("cada puesto separa cargo, empresa, periodo y logros en lista", () => {
    renderSobreMi("/sobre-mi/formacion-experiencia");

    const jobs = screen.getAllByRole("heading", { level: 3 });
    expect(jobs.map((job) => job.lastChild.textContent)).toEqual([
      "TECH LEAD BACKEND DEVELOPER SPECIALIST",
      "ANALISTA TÉCNICO BACKEND SSR",
      "ANALISTA DE INCIDENTES / FULLSTACK DEVELOPER",
      "ANALISTA PROGRAMADOR FULL STACK",
    ]);

    const achievements = jobs.map((job) =>
      within(within(job.parentElement).getByRole("list")).getAllByRole(
        "listitem"
      )
    );
    expect(achievements.map((items) => items.length)).toEqual([7, 4, 4, 3]);
    achievements
      .flat()
      .forEach((item) => expect(item.textContent).not.toMatch(/^\s*•/));

    const indra = within(jobs[1].parentElement);
    expect(indra.getByText("INDRA")).toBeInTheDocument();
    expect(indra.getByText("Julio 2023 - Diciembre 2024")).toBeInTheDocument();
  });

  test.each([
    ["/sobre-mi/formacion-experiencia", [1, 2, 3, 3, 3, 3]],
    ["/sobre-mi/formacion-experiencia#formacion_academica", [1, 2, 3]],
    ["/sobre-mi/aptitudes#analitico", [1, 2]],
  ])("%s ordena los encabezados sin saltos", (route, levels) => {
    renderSobreMi(route);

    expect(
      screen.getAllByRole("heading").map((heading) => Number(heading.tagName[1]))
    ).toEqual(levels);
  });
});
