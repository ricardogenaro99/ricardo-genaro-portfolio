import React from "react";
import styled from "styled-components";
import { device } from "../styles/Breakpoints";
import Accordion from "./accordion/Accordion";

const Container = styled.aside`
  width: 100%;
  position: relative;
  top: 0;
  > div {
    position: fixed;
    top: var(--height-header);
    height: calc(100vh - var(--height-header) - var(--height-footer));
    width: var(--max-width-explorer);
    overflow-y: auto;
    > section > * {
      outline: var(--outline);
    }
  }

  font-size: var(--size-labels) !important;
  * {
    font-size: var(--size-labels) !important;
  }

  @media ${device.tabletM} {
    > div {
      position: relative;
      top: auto;
      height: auto;
      width: 100%;
      overflow-y: visible;

      display: flex;
      flex-direction: column;
    }
  }
`;
const Explorer = ({ sections = [] }) => {
  return (
    <Container>
      <div>
        {sections.map((e, i) => (
          <Accordion key={i} title={e.title} content={e.content} />
        ))}
      </div>
    </Container>
  );
};

export default Explorer;
