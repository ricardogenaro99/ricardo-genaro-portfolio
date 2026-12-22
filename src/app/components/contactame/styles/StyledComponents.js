import styled, { keyframes } from "styled-components";

const fadeInError = keyframes`
  from {
    opacity: 0;
    transform: translateY(-3px);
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
    animation: ${fadeInError} 0.3s ease-out;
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
    transition: border-color 0.25s ease, background-color 0.25s ease,
      box-shadow 0.25s ease;

    &:hover {
      background: var(--primary-color-blue-active);
      border-color: var(--secondary-color-gray-hover-item);
    }

    &:focus {
      background: var(--primary-color-blue-active);
      border-color: var(--secondary-color-purple);
      box-shadow: 0 0 0 1px var(--secondary-color-purple),
        0 0 12px rgba(77, 91, 206, 0.25);
      color: var(--secondary-color-white);
    }

    /* Evita el fondo claro que pone el navegador al autocompletar */
    &:-webkit-autofill {
      -webkit-text-fill-color: var(--secondary-color-white);
      box-shadow: inset 0 0 0 100px var(--primary-color-blue);
    }

    &:-webkit-autofill:focus {
      box-shadow: 0 0 0 1px var(--secondary-color-purple),
        inset 0 0 0 100px var(--primary-color-blue);
    }

    &[aria-invalid="true"] {
      border-color: var(--accent-color-error);
    }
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
  animation: ${fadeInError} 0.25s ease-out;
`;

export const MensajeEnviadoContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  max-width: 400px;

  * {
    text-align: center;
  }

  div {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    flex-wrap: wrap;

    span {
      font-size: var(--size-subheadline);
      font-weight: 400;
      color: var(--secondary-color-white);
    }

    img {
      height: 50px;
      width: 50px;
    }
  }
`;
