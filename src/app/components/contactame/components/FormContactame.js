import { ButtonGray } from "app/shared/components";
import {
  FormContactameContainer,
  SubmitErrorBanner,
} from "../styles/StyledComponents";
import { LabelInput, LabelTextArea } from "./LabelTextAreaInput";

const FormContactame = ({
  form,
  errors,
  submitError,
  onChange,
  onSubmit,
  onBlur,
}) => {
  return (
    <FormContactameContainer onSubmit={onSubmit} noValidate>
      <LabelInput
        name="nombre"
        form={form}
        errors={errors}
        onChange={onChange}
        onBlur={onBlur}
      />
      <LabelInput
        type="email"
        name="email"
        form={form}
        errors={errors}
        onChange={onChange}
        onBlur={onBlur}
      />
      <LabelTextArea
        name="mensaje"
        form={form}
        errors={errors}
        onChange={onChange}
        onBlur={onBlur}
        rows={5}
      />
      {submitError ? (
        <SubmitErrorBanner role="alert">{submitError}</SubmitErrorBanner>
      ) : null}
      <div>
        <ButtonGray type="submit" id="sendBtn">
          enviar-mensaje
        </ButtonGray>
      </div>
    </FormContactameContainer>
  );
};

export default FormContactame;
