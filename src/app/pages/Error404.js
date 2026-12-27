import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import {
  ProjectAction,
  ProjectActions,
} from "app/components/proyectos/styles/StyledComponents";

const Error404Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 0 5%;
  text-align: center;
`;

/* Con un mensaje propio, la página ya ofrece su navegación */
const Error404 = ({ message }) => {
  return (
    <Error404Container>
      <h1>{message || "Error 404, página no encontrada"}</h1>
      {message ? null : (
        <ProjectActions>
          <ProjectAction as={Link} to="/">
            ir-al-inicio
          </ProjectAction>
          <ProjectAction as={Link} to="/proyectos">
            ver-proyectos
          </ProjectAction>
        </ProjectActions>
      )}
    </Error404Container>
  );
};

export default Error404;
