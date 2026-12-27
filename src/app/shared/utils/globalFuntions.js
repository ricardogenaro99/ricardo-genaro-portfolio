export function convertSizeCss(value, metric = "px") {
  return "".concat(value, metric);
}

export const removeAccents = (str) => {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

// Fecha local en formato YYYY-MM-DD (toISOString daría la fecha en UTC)
export const formatLocalDate = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
