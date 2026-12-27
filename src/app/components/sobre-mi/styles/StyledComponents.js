import styled from "styled-components";
import { device } from "app/shared/styles/Breakpoints";

export const SectionExplorerSobreMi = styled.div`
  display: grid;
  gap: 10px;
  span {
    -ms-word-break: break-word;
    word-break: break-word;
    word-break: break-word;
    -ms-hyphens: auto;
    -moz-hyphens: auto;
    -webkit-hyphens: auto;
    hyphens: auto;
    &.section_explorer-flex {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    &.section_explorer-tree {
      display: grid;
      gap: 5px;
    }
  }

  ul {
    padding-left: 18px;
    display: grid;
    gap: 5px;

    li {
      display: flex;
      justify-content: flex-start;
    }
  }

  .item-list-span {
    cursor: pointer;
    a {
      color: var(--secondary-color-gray);
      text-decoration: none;
    }
    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: var(--secondary-color-gray-hover-item);
        a {
          color: var(--secondary-color-gray-hover-item);
        }
      }
    }
    a[aria-current="page"] {
      color: var(--secondary-color-white);
    }
  }
`;

export const SobreMiContentWrapper = styled.div`
  max-width: 1100px;
  width: 100%;
`;

/* Todas las separaciones son de una línea para cuadrar con la numeración */
export const ItemSection = styled.section`
  display: grid;
  row-gap: var(--line-height-work-station);

  > h2 {
    color: var(--secondary-color-white);
    font-size: var(--size-title);
  }
`;

export const SectionEntry = styled.div`
  h3 {
    color: var(--secondary-color-white);
  }

  .prefix,
  .client,
  .period {
    color: var(--secondary-color-gray);
  }

  .prefix {
    font-weight: 400;
  }

  .data {
    display: flex;
    flex-wrap: wrap;
    column-gap: 16px;
  }

  .entity {
    color: var(--accent-color-orange);
    font-weight: 500;
  }

  .body,
  ul {
    color: var(--secondary-color-silver);
  }

  /* Guía de indentación, como en el editor */
  ul {
    margin-left: 8px;
    padding-left: 28px;
    border-left: 1px solid var(--lines-color);
    list-style: disc;
  }

  li::marker {
    color: var(--secondary-color-gray);
  }

  @media ${device.mobileL} {
    ul {
      margin-left: 0;
      padding-left: 20px;
    }
  }
`;

export const StackList = styled.dl`
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: var(--line-height-work-station);

  dt {
    color: var(--secondary-color-gray);
  }

  dd {
    margin: 0;
    color: var(--secondary-color-silver);
  }

  @media ${device.mobileL} {
    display: block;

    dd + dt {
      margin-top: var(--line-height-work-station);
    }
  }
`;
