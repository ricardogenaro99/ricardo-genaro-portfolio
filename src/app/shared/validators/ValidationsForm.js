import {
  CAMPO_EMAIL,
  CAMPO_LETRAS_ESPACIOS,
  CAMPO_MAX_CARACTERES,
  CAMPO_REQUERIDO,
} from "./Messages";

const regexNombre = /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$/;
const regexEmail = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;

export const MENSAJE_MAX_CARACTERES = 2000;

const validarNombre = (value = "") => {
  const normalizedValue = String(value ?? "").trim();
  if (!normalizedValue) {
    return CAMPO_REQUERIDO;
  } else if (!regexNombre.test(normalizedValue)) {
    return CAMPO_LETRAS_ESPACIOS;
  }
  return null;
};

const validarEmail = (value = "") => {
  const normalizedValue = String(value ?? "").trim();
  if (!normalizedValue) {
    return CAMPO_REQUERIDO;
  } else if (!regexEmail.test(normalizedValue)) {
    return CAMPO_EMAIL;
  }
  return null;
};

const validarMensaje = (value = "") => {
  const text = String(value ?? "");
  if (!text.trim()) {
    return CAMPO_REQUERIDO;
  } else if (text.length > MENSAJE_MAX_CARACTERES) {
    return CAMPO_MAX_CARACTERES("Mensaje", MENSAJE_MAX_CARACTERES);
  }
  return null;
};

export const validationsForm = (form = {}) => {
  const errors = {};

  const nombre = validarNombre(form?.nombre ?? "");
  const email = validarEmail(form?.email ?? "");
  const mensaje = validarMensaje(form?.mensaje ?? "");

  if (nombre) errors.nombre = nombre;
  if (email) errors.email = email;
  if (mensaje) errors.mensaje = mensaje;

  return errors;
};

export const validateInputWhitName = (form, name) => {
  const value = form?.[name] ?? "";

  switch (name) {
    case "nombre":
      return validarNombre(value);
    case "email":
      return validarEmail(value);
    case "mensaje":
      return validarMensaje(value);
    default:
      return null;
  }
};
