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
          Lidero equipos backend y diseño microservicios en AWS para seguros y
          banca. Más de 5 años de experiencia.
        </p>
        <p>
          Trabajo sobre todo con Node.js, TypeScript y Java (Spring Boot), y en
          AWS con CDK, EKS, Step Functions, EventBridge, Lambda, RDS, DynamoDB,
          SQS y Cognito. También automatizo procesos de negocio con Camunda 7 y
          uso IA para optimizar desarrollos.
        </p>
        <p>
          Llevo más de 3 años coliderando y liderando equipos, con Scrum. Defino
          estándares de calidad y pruebas unitarias, de integración y E2E, y uso
          Circuit Breaker y Fallbacks para que los servicios toleren fallos.
        </p>
        <p>Si quieres conversar sobre tu equipo o tu proyecto, escríbeme.</p>
      </Container>
    </ComentMultiple>
  );
};

export default SobreMiIndex;
