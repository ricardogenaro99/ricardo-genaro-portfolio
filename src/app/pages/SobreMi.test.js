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
    expect(achievements.map((items) => items.length)).toEqual([5, 3, 3, 2]);
    achievements
      .flat()
      .forEach((item) => expect(item.textContent).not.toMatch(/^\s*•/));

    const indra = within(jobs[1].parentElement);
    expect(indra.getByText("INDRA")).toBeInTheDocument();
    expect(indra.getByText("Julio 2023 - Diciembre 2024")).toBeInTheDocument();

    // El cliente va entre entidad y periodo, y solo donde existe
    expect(
      jobs.map((job) => job.parentElement.querySelector(".data").textContent)
    ).toEqual([
      "RIMAC SEGUROS Y REASEGUROS Enero 2025 - Presente",
      "INDRA Cliente: Rimac Seguros Julio 2023 - Diciembre 2024",
      "CHAZKI Mayo 2022 - Julio 2023",
      "ODYBANK Cliente: Unibanca Octubre 2021 - Marzo 2022",
    ]);
  });

  test("la formación muestra el título y las certificaciones", () => {
    renderSobreMi("/sobre-mi/formacion-experiencia#formacion_academica");

    const [degree, certifications] = screen.getAllByRole("heading", {
      level: 3,
    });
    expect(degree.lastChild.textContent).toBe("INGENIERÍA DE SISTEMAS");
    expect(
      within(degree.parentElement).getByText(
        "UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS"
      )
    ).toHaveClass("entity");
    expect(
      within(degree.parentElement).getByText("2018 - 2023")
    ).toHaveClass("period");

    expect(certifications.lastChild.textContent).toBe("CERTIFICACIONES");
    const entry = certifications.parentElement;
    expect(entry.querySelector(".data")).toBeNull();
    expect(
      within(entry)
        .getAllByRole("listitem")
        .map((item) => item.textContent)
    ).toEqual([
      "Camunda 7 Platform for Developers",
      "Scrum Fundamentals",
      "Programming with JavaScript",
      "Introduction to Front-End Development",
    ]);
  });

  test.each(["", "#stack", "#creativo", "#analitico"])(
    "/sobre-mi/aptitudes%s muestra el stack",
    (hash) => {
      const { container } = renderSobreMi(`/sobre-mi/aptitudes${hash}`);

      expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
        "_stack"
      );
      const texts = (selector) =>
        [...container.querySelectorAll(selector)].map((e) => e.textContent);
      expect(texts("dl > dt")).toEqual([
        "Backend",
        "AWS",
        "Datos",
        "Procesos y calidad",
        "Frontend",
      ]);
      expect(texts("dl > dd")).toEqual([
        "Node.js, TypeScript, Java (Spring Boot)",
        "CDK, EKS, Lambda, API Gateway, Step Functions, EventBridge, SQS, Cognito",
        "RDS, PostgreSQL, DynamoDB, MongoDB, Redis",
        "Camunda 7, pruebas unitarias, de integración y E2E, Docker, CI/CD",
        "React, Angular",
      ]);
    }
  );

  test.each([
    "/sobre-mi",
    "/sobre-mi/formacion-experiencia#experiencia_laboral",
    "/sobre-mi/formacion-experiencia#formacion_academica",
    "/sobre-mi/aptitudes#stack",
  ])("%s muestra el contenido sin recuadro", (route) => {
    renderSobreMi(route);

    const content = screen.getByRole("heading", { level: 1 }).parentElement;
    [content, ...content.querySelectorAll("section, div")].forEach(
      (element) => {
        const style = window.getComputedStyle(element);
        expect(style.boxShadow).toMatch(/^$|none$/);
        expect(["", "0px", "0"]).toContain(style.borderRadius);
        expect(["", "none"]).toContain(style.borderTopStyle);
        expect(["", "transparent", "rgba(0, 0, 0, 0)"]).toContain(
          style.backgroundColor
        );
      }
    );
  });

  test.each([
    ["/sobre-mi/formacion-experiencia", [1, 2, 3, 3, 3, 3]],
    ["/sobre-mi/formacion-experiencia#formacion_academica", [1, 2, 3, 3]],
    ["/sobre-mi/aptitudes#stack", [1, 2]],
  ])("%s ordena los encabezados sin saltos", (route, levels) => {
    renderSobreMi(route);

    expect(
      screen
        .getAllByRole("heading")
        .map((heading) => Number(heading.tagName[1]))
    ).toEqual(levels);
  });
});
