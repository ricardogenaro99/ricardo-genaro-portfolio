import styled, { keyframes } from "styled-components";
import { CodeStyleContainer } from "app/shared/styles/CodeStyle";

const fadeInError = keyframes`
  from {
    opacity: 0;
    transform: translateY(var(--enter-shift));
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const LabelTextAreaInputContainer = styled.div`
  display: grid;
  width: 100%;
  margin: auto;
  gap: 10px;

  .error-msg {
    color: var(--accent-color-error);
    font-size: var(--size-caption);
    line-height: 1.2em;
    font-weight: 500;
    animation: ${fadeInError} var(--transition);
  }

  input,
  textarea {
    border: 1px solid #567290;
    width: 100%;
    background: rgba(1, 17, 31, 0.5);
    outline: none;
    border-radius: 8px;
    padding: 14px 18px;
    color: var(--secondary-color-white);
    resize: none;
    font-family: inherit;

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        background: var(--primary-color-blue-active);
        border-color: var(--secondary-color-gray-hover-item);
      }
    }

    &:focus {
      background: var(--primary-color-blue-active);
      border-color: var(--accent-color-orange);
      box-shadow: 0 0 0 1px var(--accent-color-orange);
      color: var(--secondary-color-white);
    }

    /* Evita el fondo claro que pone el navegador al autocompletar */
    &:-webkit-autofill {
      -webkit-text-fill-color: var(--secondary-color-white);
      box-shadow: inset 0 0 0 100px var(--primary-color-blue);
    }

    &:-webkit-autofill:focus {
      box-shadow: 0 0 0 1px var(--accent-color-orange),
        inset 0 0 0 100px var(--primary-color-blue);
    }

    &[aria-invalid="true"] {
      border-color: var(--accent-color-error);
    }
  }
`;

/* Marca de línea modificada, como la de git: cae en el margen, fuera del flujo */
export const FieldLine = styled(CodeStyleContainer)`
  position: relative;

  &[data-modified]::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: -10px;
    width: 3px;
    background: var(--accent-color-orange);
  }
`;

export const CharacterCount = styled.span`
  justify-self: end;
  color: var(--secondary-color-gray);

  && {
    font-size: var(--size-caption);
    line-height: 1.2em;
  }
`;

export const FormContactameContainer = styled.form`
  max-width: 450px;
  width: 85%;
  margin: auto;
  display: grid;
  gap: 28px;
`;

export const SubmitErrorBanner = styled.div`
  border: 1px solid var(--accent-color-error);
  background: rgba(204, 103, 103, 0.12);
  color: var(--accent-color-error);
  border-radius: 8px;
  padding: 12px 16px;
  font-size: var(--size-code);
  line-height: 1.4;
  font-weight: 500;
  animation: ${fadeInError} var(--transition);
`;

export const MensajeEnviadoContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  max-width: 400px;

  text-align: center;

  h2 {
    font-size: var(--size-subheadline);
    font-weight: 400;
    color: var(--secondary-color-white);
  }
`;
