import { useEffect } from "react";
import { ButtonGray } from "app/shared/components";
import { MENSAJE_MAX_CARACTERES } from "app/shared/validators/ValidationsForm";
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
  onActiveFieldChange,
}) => {
  // Al quitar el formulario del documento no llega ningún blur
  useEffect(() => () => onActiveFieldChange(null), [onActiveFieldChange]);

  return (
    <FormContactameContainer
      onSubmit={onSubmit}
      onFocus={(e) => onActiveFieldChange(e.target.name || null)}
      onBlur={() => onActiveFieldChange(null)}
      noValidate
    >
      <LabelInput
        name="nombre"
        autoComplete="name"
        form={form}
        errors={errors}
        onChange={onChange}
        onBlur={onBlur}
      />
      <LabelInput
        type="email"
        name="email"
        autoComplete="email"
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
        maxCharacters={MENSAJE_MAX_CARACTERES}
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
