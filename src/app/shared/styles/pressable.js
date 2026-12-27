import { css } from "styled-components";

/* Respuesta al pulsar; la transición global de botones y enlaces la acompaña */
export const pressable = css`
  @media (prefers-reduced-motion: no-preference) {
    &:active {
      transform: scale(0.97);
    }
  }
`;
