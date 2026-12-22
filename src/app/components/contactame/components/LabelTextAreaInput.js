import {
  CharacterCount,
  LabelTextAreaInputContainer,
} from "../styles/StyledComponents";
import LabelErrorContainer, { getErrorId } from "./LabelErrorContainer";

export const LabelInput = ({
  name,
  type = "text",
  form,
  errors,
  onChange,
  onBlur,
  autoComplete,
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
        autoComplete={autoComplete}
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
  maxCharacters,
}) => {
  const id = `textarea${name}`;
  const countId = `${id}-count`;
  const errorInput = errors?.[name];
  const value = form?.[name] ?? "";
  return (
    <LabelTextAreaInputContainer>
      <LabelErrorContainer id={id} label={name} error={errorInput} />
      <textarea
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={Boolean(errorInput)}
        aria-describedby={
          errorInput ? `${getErrorId(id)} ${countId}` : countId
        }
        rows={rows}
        autoComplete="off"
      ></textarea>
      <CharacterCount id={countId}>
        {value.length}/{maxCharacters}
      </CharacterCount>
    </LabelTextAreaInputContainer>
  );
};
