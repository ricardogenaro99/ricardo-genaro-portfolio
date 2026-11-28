import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Accordion from "./accordion/Accordion";
import Checked from "./Checked";
import EditorTabBar from "./EditorTabBar";
import Navbar from "./header/components/Navbar";
import ImageWithSkeleton from "./ImageWithSkeleton";

describe("FED-13 Shared UI & a11y hardening", () => {
  const originalInnerWidth = window.innerWidth;
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: originalInnerWidth,
    });
    window.matchMedia = originalMatchMedia;
    vi.restoreAllMocks();
  });

  test("Accordion inicia abierto en desktop (> 830px) y cerrado en móvil (<= 830px) con aria-expanded correcto", () => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 1024,
    });

    const { container, unmount } = render(
      <Accordion title="proyectos" content={<span>Filtros</span>} />
    );

    const desktopButton = screen.getByRole("button", { name: /proyectos/i });
    expect(desktopButton).toHaveAttribute("type", "button");
    expect(desktopButton).toHaveAttribute("aria-expanded", "true");
    expect(
      container.querySelector(".accordion__content")
    ).toHaveClass("accordion__content--open");

    fireEvent.click(desktopButton);
    expect(desktopButton).toHaveAttribute("aria-expanded", "false");
    expect(
      container.querySelector(".accordion__content")
    ).not.toHaveClass("accordion__content--open");

    unmount();

    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 400,
    });

    const mobileRender = render(
      <Accordion title="contacto" content={<span>Correo</span>} />
    );

    const mobileButton = screen.getByRole("button", { name: /contacto/i });
    expect(mobileButton).toHaveAttribute("type", "button");
    expect(mobileButton).toHaveAttribute("aria-expanded", "false");
    expect(
      mobileRender.container.querySelector(".accordion__content")
    ).not.toHaveClass("accordion__content--open");

    fireEvent.click(mobileButton);
    expect(mobileButton).toHaveAttribute("aria-expanded", "true");
    expect(
      mobileRender.container.querySelector(".accordion__content")
    ).toHaveClass("accordion__content--open");
  });

  test("Accordion sincroniza su estado al cruzar el breakpoint tabletM (830px) y limpia el listener", () => {
    let changeHandler = null;
    const removeEventListenerMock = vi.fn();

    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: (_event, handler) => {
        changeHandler = handler;
      },
      removeEventListener: removeEventListenerMock,
    }));

    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 1024,
    });

    const { unmount } = render(
      <Accordion title="sección" content={<span>Contenido</span>} />
    );

    const button = screen.getByRole("button", { name: /sección/i });
    expect(button).toHaveAttribute("aria-expanded", "true");

    act(() => {
      changeHandler({ matches: true });
    });
    expect(button).toHaveAttribute("aria-expanded", "false");

    act(() => {
      changeHandler({ matches: false });
    });
    expect(button).toHaveAttribute("aria-expanded", "true");

    unmount();
    expect(removeEventListenerMock).toHaveBeenCalledWith(
      "change",
      changeHandler
    );
  });

  test("Checked es enfocable por teclado y accesible vía getByRole('checkbox')", () => {
    const handleToggle = vi.fn();
    const { container } = render(
      <div>
        <Checked name="react" active={true} setActive={handleToggle} />
      </div>
    );

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toBeChecked();
    expect(window.getComputedStyle(checkbox).display).not.toBe("none");

    userEvent.tab();
    expect(checkbox).toHaveFocus();

    userEvent.click(container.querySelector("label.cbx"));
    expect(handleToggle).toHaveBeenCalledTimes(1);
  });

  test("EditorTabBar e ImageWithSkeleton renderizan sin console.error ni atributos active/loaded en el DOM", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const tabs = [
      { name: "proyectos.json", path: "/proyectos" },
      { name: "contactame.js", path: "/contactame" },
    ];

    const { container } = render(
      <MemoryRouter initialEntries={["/proyectos"]}>
        <EditorTabBar tabs={tabs} />
        <ImageWithSkeleton src="/avatar192.png" alt="Avatar de prueba" />
      </MemoryRouter>
    );

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    links.forEach((link) => {
      expect(link).not.toHaveAttribute("active");
    });

    const img = screen.getByAltText("Avatar de prueba");
    expect(img).not.toHaveAttribute("loaded");
    expect(container.querySelector("[loaded]")).toBeNull();

    fireEvent.load(img);
    expect(img).not.toHaveAttribute("loaded");
    expect(container.querySelector("[loaded]")).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("Navbar usa prop transitoria $watchMenu sin filtrarla al DOM", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const { container, rerender } = render(
      <MemoryRouter initialEntries={["/proyectos"]}>
        <Navbar watchMenu={false} clickItemMenu={vi.fn()} />
      </MemoryRouter>
    );

    const nav = container.querySelector("nav");
    expect(nav).toBeInTheDocument();
    expect(nav).not.toHaveAttribute("watchmenu");
    expect(screen.getByRole("link", { name: "_proyectos" })).toBeInTheDocument();

    rerender(
      <MemoryRouter initialEntries={["/proyectos"]}>
        <Navbar watchMenu={true} clickItemMenu={vi.fn()} />
      </MemoryRouter>
    );
    expect(nav).not.toHaveAttribute("watchmenu");
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
