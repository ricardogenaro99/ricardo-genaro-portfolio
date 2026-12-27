import React from "react";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";
import {
  FileSection,
  ProjectAction,
  ProjectActions,
  WorkspaceTitle,
} from "app/components/proyectos/styles/StyledComponents";
import { EditorTabBar, Enumeracion } from "app/shared/components";
import {
  EditorPaneTemplate,
  WorkStationSectionTemplate,
} from "app/templates/Templates";

/* Primera línea del archivo, alineada con la numeración del editor */
const FileMessage = styled.h1`
  color: var(--secondary-color-silver);
  font-weight: 400;
`;

/* Con un mensaje propio, la página ya ofrece su navegación. Sin él, es un
   archivo más del editor */
const Error404 = ({ message }) => {
  const { pathname } = useLocation();

  if (message) {
    return <FileMessage>{message}</FileMessage>;
  }

  return (
    <EditorPaneTemplate>
      <EditorTabBar tabs={[{ name: "404.md", path: pathname }]} showOnMobile />
      <WorkStationSectionTemplate>
        <Enumeracion>
          <WorkspaceTitle>Error 404, página no encontrada</WorkspaceTitle>
          <FileSection as="div">
            <ProjectActions>
              <ProjectAction as={Link} to="/">
                ir-al-inicio
              </ProjectAction>
              <ProjectAction as={Link} to="/proyectos">
                ver-proyectos
              </ProjectAction>
            </ProjectActions>
          </FileSection>
        </Enumeracion>
      </WorkStationSectionTemplate>
    </EditorPaneTemplate>
  );
};

export default Error404;
