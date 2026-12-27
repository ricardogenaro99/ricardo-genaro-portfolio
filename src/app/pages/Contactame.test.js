import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  CAMPO_EMAIL,
  CAMPO_LETRAS_ESPACIOS,
  CAMPO_MAX_CARACTERES,
  CAMPO_REQUERIDO,
} from "app/shared/validators/Messages";
import {
  MENSAJE_MAX_CARACTERES,
  validationsForm,
} from "app/shared/validators/ValidationsForm";
import Contactame from "./Contactame";

const renderContactame = () =>
  render(
    <MemoryRouter initialEntries={["/contactame"]}>
      <Contactame />
    </MemoryRouter>
  );

describe("Contactame page", () => {
  test("marca en la vista de código la línea del campo con el foco", () => {
    renderContactame();
    const marked = () =>
      [...document.querySelectorAll("code[data-modified]")].map(
        (line) => line.textContent
      );

    expect(marked()).toEqual([]);
    fireEvent.focus(screen.getByLabelText(/_email:/i));
    expect(marked()).toEqual(["email:'',"]);
    fireEvent.blur(screen.getByLabelText(/_email:/i));
    expect(marked()).toEqual([]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("renderiza sin errores prematuros ni valores 'null' en la vista de código", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    renderContactame();

    expect(screen.queryAllByRole("alert")).toHaveLength(0);
    expect(screen.queryByText(/'null',/i)).toBeNull();
    expect(screen.getAllByText("'',")).toHaveLength(3);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("la vista de código muestra la fecha local en formato YYYY-MM-DD", () => {
    vi.useFakeTimers({ now: new Date(2026, 0, 5, 23, 30) });
    renderContactame();
    vi.useRealTimers();

    expect(screen.getByText("'2026-01-05'")).toBeInTheDocument();
  });

  test("el enlace de correo abre un mensaje con el asunto del portafolio", () => {
    renderContactame();

    const href = screen
      .getByRole("link", { name: "mándame_un_correo" })
      .getAttribute("href");
    expect(href).toBe(
      "mailto:genaro.choquehuanca.palli@gmail.com?subject=Contacto%20desde%20tu%20portafolio"
    );
  });

  test("submit vacío muestra errores en los 3 campos y no llama a fetch; errores se asignan a cada campo sin sobrescribirse ni mutar form", () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ success: "true" }),
    });

    const originalForm = {
      nombre: "123",
      email: "correo-invalido",
      mensaje: "a".repeat(MENSAJE_MAX_CARACTERES + 1),
    };
    const frozenSnapshot = { ...originalForm };
    const unitErrors = validationsForm(originalForm);

    expect(originalForm).toEqual(frozenSnapshot);
    expect(unitErrors).toEqual({
      nombre: CAMPO_LETRAS_ESPACIOS,
      email: CAMPO_EMAIL,
      mensaje: CAMPO_MAX_CARACTERES("Mensaje", 2000),
    });

    renderContactame();

    fireEvent.click(screen.getByRole("button", { name: /enviar-mensaje/i }));

    expect(fetchMock).not.toHaveBeenCalled();

    const alerts = screen.getAllByRole("alert");
    expect(alerts).toHaveLength(3);
    alerts.forEach((alert) => {
      expect(alert).toHaveTextContent(CAMPO_REQUERIDO);
    });

    expect(screen.getByLabelText(/_nombre:/i)).toHaveAttribute(
      "aria-invalid",
      "true"
    );
    expect(screen.getByLabelText(/_email:/i)).toHaveAttribute(
      "aria-invalid",
      "true"
    );
    expect(screen.getByLabelText(/_mensaje:/i)).toHaveAttribute(
      "aria-invalid",
      "true"
    );

    // Verifica que al ingresar valores inválidos distintos en cada campo se muestran sus mensajes diferenciados
    fireEvent.change(screen.getByLabelText(/_nombre:/i), {
      target: { name: "nombre", value: "Ricardo123" },
    });
    fireEvent.change(screen.getByLabelText(/_email:/i), {
      target: { name: "email", value: "correo-malo" },
    });
    fireEvent.change(screen.getByLabelText(/_mensaje:/i), {
      target: { name: "mensaje", value: "x".repeat(MENSAJE_MAX_CARACTERES + 1) },
    });

    expect(screen.getByText(CAMPO_LETRAS_ESPACIOS)).toBeInTheDocument();
    expect(screen.getByText(CAMPO_EMAIL)).toBeInTheDocument();
    expect(
      screen.getByText(CAMPO_MAX_CARACTERES("Mensaje", 2000))
    ).toBeInTheDocument();
  });

  test("el contador del mensaje acompaña al límite de 2000 sin anunciarse en cada tecla", () => {
    renderContactame();
    const mensaje = screen.getByLabelText(/_mensaje:/i);

    expect(screen.getByText("0/2000")).toBeInTheDocument();

    fireEvent.change(mensaje, {
      target: { name: "mensaje", value: "a".repeat(2000) },
    });
    fireEvent.blur(mensaje);
    const count = screen.getByText("2000/2000");
    expect(mensaje).toHaveAttribute("aria-invalid", "false");
    expect(mensaje).toHaveAttribute("aria-describedby", count.id);
    expect(count.closest("[aria-live], [role='status'], [role='alert']")).toBeNull();

    fireEvent.change(mensaje, {
      target: { name: "mensaje", value: "a".repeat(2001) },
    });
    expect(screen.getByText("2001/2000")).toBe(count);
    expect(mensaje).toHaveAttribute("aria-invalid", "true");
    expect(mensaje.getAttribute("aria-describedby").split(" ")).toEqual([
      screen.getByRole("alert").id,
      count.id,
    ]);
  });

  test("nombre y email permiten el autocompletado del navegador", () => {
    renderContactame();

    expect(screen.getByLabelText(/_nombre:/i)).toHaveAttribute(
      "autocomplete",
      "name"
    );
    expect(screen.getByLabelText(/_email:/i)).toHaveAttribute(
      "autocomplete",
      "email"
    );
  });

  test("acepta email moderno con '+' y dígitos en dominio (dev+2026@mail2.empresa.pe) y realiza un único fetch al enviar", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ success: "true", message: "Email sent" }),
    });

    renderContactame();

    const nombreInput = screen.getByLabelText(/_nombre:/i);
    const emailInput = screen.getByLabelText(/_email:/i);
    const mensajeInput = screen.getByLabelText(/_mensaje:/i);

    fireEvent.change(nombreInput, {
      target: { name: "nombre", value: "Ricardo Genaro" },
    });
    fireEvent.change(emailInput, {
      target: { name: "email", value: "dev+2026@mail2.empresa.pe" },
    });
    fireEvent.blur(emailInput);

    expect(emailInput).toHaveAttribute("aria-invalid", "false");
    expect(screen.queryByText(CAMPO_EMAIL)).toBeNull();

    fireEvent.change(mensajeInput, {
      target: { name: "mensaje", value: "Hola, me interesa colaborar contigo." },
    });

    fireEvent.click(screen.getByRole("button", { name: /enviar-mensaje/i }));

    await waitFor(() => {
      expect(screen.getByText("Mensaje enviado")).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [requestUrl, requestOptions] = fetchMock.mock.calls[0];
    expect(requestUrl).toBe(
      "https://formsubmit.co/ajax/genaro.choquehuanca.palli@gmail.com"
    );
    expect(requestOptions.method).toBe("POST");
    expect(JSON.parse(requestOptions.body)).toEqual({
      nombre: "Ricardo Genaro",
      email: "dev+2026@mail2.empresa.pe",
      mensaje: "Hola, me interesa colaborar contigo.",
    });
  });

  test("fallo de red o respuesta errónea muestra banner role='alert' y no da el mensaje por enviado", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockRejectedValueOnce(new Error("Fallo de red"))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          err: true,
          status: 500,
          statusText: "Error interno del servidor",
        }),
      });

    renderContactame();

    fireEvent.change(screen.getByLabelText(/_nombre:/i), {
      target: { name: "nombre", value: "Ricardo Genaro" },
    });
    fireEvent.change(screen.getByLabelText(/_email:/i), {
      target: { name: "email", value: "dev+2026@mail2.empresa.pe" },
    });
    fireEvent.change(screen.getByLabelText(/_mensaje:/i), {
      target: { name: "mensaje", value: "Mensaje de prueba" },
    });

    fireEvent.click(screen.getByRole("button", { name: /enviar-mensaje/i }));

    const networkAlert = await screen.findByRole("alert");
    expect(networkAlert).toHaveTextContent(/Fallo de red/i);
    expect(screen.queryByText("Mensaje enviado")).toBeNull();

    // Segundo intento con respuesta { err: true }
    fireEvent.click(screen.getByRole("button", { name: /enviar-mensaje/i }));

    const apiAlert = await screen.findByRole("alert");
    expect(apiAlert).toHaveTextContent(/Error interno del servidor/i);
    expect(screen.queryByText("Mensaje enviado")).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  test("respuesta exitosa confirma el envío y 'enviar-nuevo-mensaje' resetea el formulario", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: "true" }),
    });

    renderContactame();

    fireEvent.change(screen.getByLabelText(/_nombre:/i), {
      target: { name: "nombre", value: "Ricardo Genaro" },
    });
    fireEvent.change(screen.getByLabelText(/_email:/i), {
      target: { name: "email", value: "ricardo@genaro.space" },
    });
    fireEvent.change(screen.getByLabelText(/_mensaje:/i), {
      target: { name: "mensaje", value: "Hola Ricardo!" },
    });

    const status = screen.getByRole("status");
    expect(status).toBeEmptyDOMElement();

    fireEvent.click(screen.getByRole("button", { name: /enviar-mensaje/i }));
    expect(status).toHaveTextContent("enviando…");

    expect(
      await screen.findByRole("heading", { name: "Mensaje enviado" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Te responderé al correo que dejaste.")
    ).toBeInTheDocument();
    expect(status).toBeEmptyDOMElement();

    fireEvent.click(
      screen.getByRole("button", { name: /enviar-nuevo-mensaje/i })
    );

    expect(screen.queryByText("Mensaje enviado")).toBeNull();
    expect(screen.getByLabelText(/_nombre:/i)).toHaveValue("");
    expect(screen.getByLabelText(/_email:/i)).toHaveValue("");
    expect(screen.getByLabelText(/_mensaje:/i)).toHaveValue("");
    expect(screen.queryAllByRole("alert")).toHaveLength(0);
  });
});
