import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
`;
export const getErrorId = (id) => `${id}-error`;

const LabelErrorContainer = ({ id, label, error }) => {
  const textLabel = `_${label}:`;

  return (
    <Container>
      <label htmlFor={id}>{textLabel} </label>
      {error ? (
        <span id={getErrorId(id)} className="error-msg" role="alert">
          {error}
        </span>
      ) : null}
    </Container>
  );
};

export default LabelErrorContainer;
