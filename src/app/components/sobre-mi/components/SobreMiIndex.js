import styled from "styled-components";
import { ComentMultiple } from "app/shared/components";

const Container = styled.div`
  display: grid;
  gap: var(--line-height-work-station);
`;

const SobreMiIndex = () => {
  return (
    <ComentMultiple>
      <Container>
        <p>
          Soy Tech Lead backend en Rimac Seguros. Diseño microservicios en AWS y
          lidero a los equipos que los construyen.
        </p>
        <p>
          Tengo más de 5 años de experiencia en seguros, banca y logística, 3 de
          ellos liderando equipos técnicos y de soporte.
        </p>
        <p>Si quieres conversar sobre tu equipo o tu proyecto, escríbeme.</p>
      </Container>
    </ComentMultiple>
  );
};

export default SobreMiIndex;
