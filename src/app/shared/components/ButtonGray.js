import styled from "styled-components";
import { pressable } from "../styles/pressable";

export const ButtonGrayContainer = styled.button`
  cursor: pointer;
  padding: 10px 18px;
  background: var(--button-gray);
  text-decoration: none;
  border-radius: 8px;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 500;
  border: 1px solid transparent;
  ${pressable}

  @media (hover: hover) and (pointer: fine) {
    &:not(.disabled):hover {
      background: var(--button-gray-hover);
      border-color: rgba(255, 255, 255, 0.08);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }
`;

const ButtonGray = ({ children, onClick, type, id, disabled }) => {
  return (
    <ButtonGrayContainer
      id={id}
      type={type || "button"}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </ButtonGrayContainer>
  );
};

export default ButtonGray;
