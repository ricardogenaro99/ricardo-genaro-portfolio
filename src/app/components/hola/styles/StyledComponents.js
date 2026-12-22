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

          &:not(.disabled):hover {
            background: var(--accent-color-cream);
          }
        `
      : ""}

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:not(.disabled):hover,
    &:not(.disabled):active {
      transform: none;
    }
  }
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
          color: var(--secondary-color-purple);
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
    img {
      width: 100%;
      object-fit: cover;
      filter: drop-shadow(1px 2px 3px rgba(0, 0, 0, 0.8)) brightness(73%);
    }
  }
`;
