import { LabelTextAreaInputContainer } from "../styles/StyledComponents";
import LabelErrorContainer, { getErrorId } from "./LabelErrorContainer";

export const LabelInput = ({
  name,
  type = "text",
  form,
  errors,
  onChange,
  onBlur,
}) => {
  const id = `input${name}`;
  const errorInput = errors?.[name];
  return (
    <LabelTextAreaInputContainer>
      <LabelErrorContainer id={id} label={name} error={errorInput} />
      <input
        name={name}
        id={id}
        type={type}
        value={form?.[name] ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={Boolean(errorInput)}
        aria-describedby={errorInput ? getErrorId(id) : undefined}
        autoComplete="off"
      />
    </LabelTextAreaInputContainer>
  );
};

export const LabelTextArea = ({
  name,
  form,
  errors,
  onChange,
  onBlur,
  rows,
}) => {
  const id = `textarea${name}`;
  const errorInput = errors?.[name];
  return (
    <LabelTextAreaInputContainer>
      <LabelErrorContainer id={id} label={name} error={errorInput} />
      <textarea
        name={name}
        id={id}
        value={form?.[name] ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={Boolean(errorInput)}
        aria-describedby={errorInput ? getErrorId(id) : undefined}
        rows={rows}
        autoComplete="off"
      ></textarea>
    </LabelTextAreaInputContainer>
  );
};
