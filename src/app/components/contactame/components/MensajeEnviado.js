import { ButtonGray } from "app/shared/components";
import { MensajeEnviadoContainer } from "../styles/StyledComponents";

const MensajeEnviado = ({ clickNuevoMensaje }) => {
  return (
    <MensajeEnviadoContainer>
      <h2>Mensaje enviado</h2>
      <p>Te responderé al correo que dejaste.</p>
      <ButtonGray onClick={clickNuevoMensaje}>enviar-nuevo-mensaje</ButtonGray>
    </MensajeEnviadoContainer>
  );
};

export default MensajeEnviado;
