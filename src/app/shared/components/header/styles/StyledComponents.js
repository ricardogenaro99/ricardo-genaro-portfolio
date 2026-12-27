import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { device } from "../../../styles/Breakpoints";
import { pressable } from "../../../styles/pressable";

export const HeaderContainer = styled.div`
  top: 0;
  width: 100%;
  position: fixed;
  z-index: 1000;
  background: var(--primary-color-blue);
  .container-header {
    height: var(--height-header);
    width: 100%;
    display: grid;
    grid-template-columns: var(--max-width-explorer) 1fr;
    outline: var(--outline);
    .name-portfolio {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 25px;
      outline: var(--outline);

      .name-text {
        font-weight: 600;
      }
    }

    * {
      font-size: var(--size-labels);
      color: var(--secondary-color-gray);
    }

    @media ${device.tabletM} {
      display: flex;
    }
  }
`;

export const sizeButtonMenu = "30px";
const touchSizeButtonMenu = "44px";

export const ButtonMenu = styled.button`
  display: none;

  @media ${device.tabletM} {
    background: transparent;
    flex-shrink: 0;
    width: ${touchSizeButtonMenu};
    height: ${touchSizeButtonMenu};
    /* Compensa el área táctil para que el icono no se desplace */
    margin-right: calc((${sizeButtonMenu} - ${touchSizeButtonMenu}) / 2);
    display: flex;
    justify-content: center;
    align-items: center;
    * {
      color: var(--secondary-color-gray);
    }
    &:focus-visible {
      outline: 2px solid var(--accent-color-orange);
    }
    ${pressable}
    @media (hover: hover) and (pointer: fine) {
      &:hover {
        background: var(--primary-color-blue-active);
        * {
          color: var(--secondary-color-gray-hover-item);
        }
      }
    }
  }
`;

export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  width: 100%;
  background: var(--primary-color-blue);
  > section {
    display: flex;
    outline: var(--outline);
    > * {
      outline: var(--outline);
    }
  }
  @media ${device.tabletM} {
    flex-direction: column;
    justify-content: start;
    position: absolute;
    top: var(--height-header);
    left: 0;
    width: 100%;
    height: calc(100vh - var(--height-header));
    height: calc(100dvh - var(--height-header));
    transform: ${(props) =>
      props.$watchMenu ? "translateX(0)" : "translateX(100%)"};
    visibility: ${(props) => (props.$watchMenu ? "visible" : "hidden")};
    pointer-events: ${(props) => (props.$watchMenu ? "auto" : "none")};
    transition: transform var(--transition), visibility var(--transition);

    > section {
      display: grid;
      grid-auto-rows: var(--height-header);
      width: 100%;
    }
  }
`;

export const NavLinkStyle = styled(NavLink)`
  height: 100%;
  min-height: var(--height-header);
  text-decoration: none;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 0 25px;
  position: relative;
  outline: none;

  /* El encabezado fija el color de cada elemento; el icono sigue al enlace */
  && svg,
  && svg * {
    color: inherit;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background: var(--primary-color-blue-active);
      color: var(--secondary-color-gray-hover-item);
    }
  }

  &:focus-visible {
    outline: 2px inset var(--accent-color-orange);
  }

  &.active {
    border-bottom: 2px solid var(--accent-color-orange);
    box-shadow: inset 0 -2px 0 var(--accent-color-orange);
    background: var(--primary-color-blue-active);
    color: var(--secondary-color-white);
  }

  /* Con el nombre a la izquierda, los cinco enlaces no caben con 25px */
  @media ${device.tabletL} {
    padding: 0 14px;
  }

  @media ${device.tabletM} {
    width: 100%;
    &.active {
      border-bottom: none;
      border-left: 2px solid var(--accent-color-orange);
      box-shadow: inset 2px 0 0 var(--accent-color-orange);
      background: var(--primary-color-blue-active);
      color: var(--secondary-color-white);
    }
  }
`;
