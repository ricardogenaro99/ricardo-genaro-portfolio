// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";
import { act } from "react-dom/test-utils";

// React 18.3 avisa una sola vez de que este `act`, el que usa Testing Library 13,
// está obsoleto. Se consume aquí para que las pruebas que comprueban
// `console.error` solo vean errores de la aplicación.
const originalError = console.error;
console.error = () => {};
act(() => {});
console.error = originalError;
