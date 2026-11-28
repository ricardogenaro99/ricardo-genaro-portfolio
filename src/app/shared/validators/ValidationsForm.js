import {
  CAMPO_EMAIL,
  CAMPO_LETRAS_ESPACIOS,
  CAMPO_MAX_CARACTERES,
  CAMPO_REQUERIDO,
} from "./Messages";

const regexNombre = /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$/;
const regexEmail = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;
const regexMensaje = /^[\s\S]{1,255}$/;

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
  const normalizedValue = String(value ?? "").trim();
  if (!normalizedValue) {
    return CAMPO_REQUERIDO;
  } else if (!regexMensaje.test(normalizedValue)) {
    return CAMPO_MAX_CARACTERES("Mensaje", 255);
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
