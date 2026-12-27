import React, { useLayoutEffect, useRef } from "react";
import styled, { css } from "styled-components";
import { Link, useLocation } from "react-router-dom";
import { SiMarkdown, SiJson, SiJavascript } from "react-icons/si";
import { device } from "../styles/Breakpoints";

const TabBarContainer = styled.div`
  position: relative;
  display: flex;
  flex-shrink: 0;
  background: var(--primary-color-blue);
  border-bottom: 1px solid var(--lines-color);
  height: 35px;
  overflow-x: auto;
  user-select: none;
  z-index: 10;

  &::-webkit-scrollbar {
    height: 3px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
  }

  @media ${device.tabletM} {
    /* 44px de área táctil más la línea inferior */
    ${(props) => (props.$showOnMobile ? "height: 45px;" : "display: none;")}
  }
`;

const tabFrame = css`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  height: 100%;
  border-right: 1px solid var(--lines-color);
  background: ${(props) => (props.$active ? "var(--primary-color-blue-active)" : "transparent")};
  color: ${(props) => (props.$active ? "var(--secondary-color-white)" : "var(--secondary-color-gray)")};
  border-bottom: 1px solid ${(props) => (props.$active ? "var(--accent-color-orange)" : "transparent")};
  transition: background-color var(--transition), color var(--transition);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background: var(--primary-color-blue-active);
      color: var(--secondary-color-white);
    }
  }
`;

const tabLabel = css`
  padding: 0 16px;
  font-family: "Fira Code", monospace;
  font-size: 12px;
  text-decoration: none;
  white-space: nowrap;

  .file-icon {
    margin-right: 8px;
    display: flex;
    align-items: center;
  }
`;

const TabItem = styled(Link)`
  ${tabFrame}
  ${tabLabel}
`;

/* Pestaña que se puede cerrar: el marco abarca el enlace y la × */
const ClosableTab = styled.div`
  ${tabFrame}
`;

const ClosableTabLink = styled(Link)`
  ${tabLabel}
  display: flex;
  align-items: center;
  height: 100%;
  padding-right: 4px;
  color: inherit;
`;

const CloseLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 100%;
  margin-right: 4px;
  color: var(--secondary-color-gray);
  text-decoration: none;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--secondary-color-white);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--accent-color-orange);
    outline-offset: -2px;
  }
`;

const getFileIcon = (name) => {
  if (name.endsWith(".md")) return <SiMarkdown color="#8ec07c" />;
  if (name.endsWith(".json")) return <SiJson color="#d79921" />;
  if (name.endsWith(".js")) return <SiJavascript color="#fabd2f" />;
  return null;
};

const EditorTabBar = ({ tabs = [], showOnMobile = false }) => {
  const { pathname, hash } = useLocation();
  const barRef = useRef(null);

  // Sin hash, o con uno desconocido, se muestra la primera pestaña de la ruta
  const cleanLocation = pathname.replace(/\/$/, "");
  const routeTabs = tabs.filter(
    (tab) => tab.path.replace(/\/$/, "") === cleanLocation
  );
  const activeTab =
    routeTabs.find((tab) => tab.hash === hash) || routeTabs[0];

  // Si las pestañas no caben, la activa queda centrada en la barra
  useLayoutEffect(() => {
    const bar = barRef.current;
    const active = bar.querySelector('[aria-current="page"]');
    if (!active) return;
    bar.scrollLeft =
      active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
  }, [activeTab?.name]);

  return (
    <TabBarContainer ref={barRef} $showOnMobile={showOnMobile}>
      {tabs.map((tab, i) => {
        const isActive = tab === activeTab;
        const destination = tab.hash ? `${tab.path}${tab.hash}` : tab.path;

        const current = isActive ? "page" : undefined;
        const label = (
          <>
            <span className="file-icon">{getFileIcon(tab.name)}</span>
            <span>{tab.name}</span>
          </>
        );

        return tab.closeTo ? (
          <ClosableTab key={i} $active={isActive}>
            <ClosableTabLink to={destination} aria-current={current}>
              {label}
            </ClosableTabLink>
            <CloseLink to={tab.closeTo} aria-label={`Cerrar ${tab.name}`}>
              ×
            </CloseLink>
          </ClosableTab>
        ) : (
          <TabItem
            key={i}
            to={destination}
            $active={isActive}
            aria-current={current}
          >
            {label}
          </TabItem>
        );
      })}
    </TabBarContainer>
  );
};

export default EditorTabBar;
