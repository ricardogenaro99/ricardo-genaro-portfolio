import React from "react";
import styled from "styled-components";
import { pressable } from "../styles/pressable";

const checkSize = "15px";

const CheckedContainer = styled.label`
  position: relative;
  border: 2px solid var(--secondary-color-gray);
  background: var(--primary-color-blue-active);
  border-radius: 4px;
  cursor: pointer;
  transition: border-color var(--transition), transform var(--transition-fast);
  ${pressable}

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--secondary-color-gray-hover-item);
    }
  }

  .cbx-input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    margin: 0;
    pointer-events: none;
  }

  .box {
    display: flex;
    justify-content: center;
    align-items: center;
    width: ${checkSize};
    height: ${checkSize};
    border-radius: 2px;
    transition: background-color var(--transition-fast),
      box-shadow var(--transition-fast);
  }

  .box svg {
    fill: none;
    opacity: 0;
    transition: opacity var(--transition-fast);
  }

  .box path {
    stroke: #fff;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .cbx-input:checked + .box {
    background-color: var(--secondary-color-gray);
    box-shadow: 0 0 0 1px var(--secondary-color-gray);

    svg {
      opacity: 1;
    }
  }

  .cbx-input:focus-visible + .box {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: 2px;
  }
`;

const Checked = ({ name, active, setActive }) => {
  return (
    <CheckedContainer className="cbx" htmlFor={name}>
      <input
        type="checkbox"
        className="cbx-input"
        id={name}
        checked={active}
        onChange={setActive}
      />
      <div className="box">
        <svg viewBox="0 0 15 15" height="10" width="12" aria-hidden="true">
          <path d="M2 8.5L6 12.5L14 1.5"></path>
        </svg>
      </div>
    </CheckedContainer>
  );
};

export default Checked;
