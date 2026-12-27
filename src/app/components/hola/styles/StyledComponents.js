import { Link } from "react-router-dom";
import styled, { css } from "styled-components";
import { ButtonGrayContainer } from "app/shared/components";
import { device } from "../../../shared/styles/Breakpoints";

export const CtaLink = styled(ButtonGrayContainer).attrs({ as: Link })`
  min-height: 44px;

  ${(props) =>
    props.$primary
      ? css`
          background: var(--accent-color-orange);
          color: var(--primary-color-blue);

          @media (hover: hover) and (pointer: fine) {
            &:not(.disabled):hover {
              background: var(--secondary-color-white);
            }
          }
        `
      : ""}
`;

/* Reserva el sitio de la imagen (640 x 706) para que no haya saltos al cargar */
export const Avatar = styled.div`
  width: clamp(280px, 30vw, 460px);
  max-width: 100%;
  aspect-ratio: 640 / 706;
`;

export const HolaContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6em 3em;
  padding: var(--padding-global);
  position: relative;
  overflow: hidden;
  width: 100%;
  min-height: var(--height-main);
  @media ${device.laptopM} {
    padding: var(--padding-page-inicio);
  }
  @media ${device.laptopS} {
    flex-wrap: wrap;
  }

  .section-left {
    z-index: 1;
    min-width: 0;
    display: grid;
    gap: 3.3em;
    div {
      display: grid;
      gap: 0.43em;

      &.section-left-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }

      &.section-left-intro {
        h1 {
          font-size: var(--size-headline);
          font-weight: 400;

          @media ${device.mobileS} {
            font-size: calc(var(--size-headline) - 10px);
          }
        }
        h2 {
          font-size: var(--size-subheadline);
          color: var(--secondary-color-silver);
          @media ${device.mobileS} {
            font-size: calc(var(--size-subheadline) - 5px);
          }
        }
        span,
        h2 {
          font-weight: 500;
        }
        span,
        h1 {
          color: var(--secondary-color-white);
        }
      }
    }
  }

  .section-right {
    z-index: 2;
    flex-shrink: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    @media ${device.laptopS} {
      flex-shrink: 1;
    }
  }
`;
