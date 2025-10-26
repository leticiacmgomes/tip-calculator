import { styled } from "styled-components";

export const InputWrapper = styled.div`
  display: grid;
  gap: 1rem;
  position: relative;
`;

export const StyledLabel = styled.label`
  font-weight: 700;
  color: hsl(186, 14%, 43%);
  text-transform: capitalize;
`;

export const StyledInputWrapper = styled.div`
  position: relative;
  display: grid;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 0.5rem 0.8rem;
  text-align: end;
  font-size: 24px;
  font-weight: 700;
  color: hsl(183, 100%, 15%);
  background-color: hsl(189, 47%, 97%);
  border: ${({ $error }) => ($error ? "solid red 1px" : "none")};
  border-radius: 0.5rem;
  cursor: pointer;


  &::placeholder {
    font-family: 'Space Mono', monospace;
  }

  &:focus,
  &:hover {
    outline: none;
    border: ${({ $error }) =>
      $error ? "solid 1px red" : "solid 2px hsl(172, 67%, 45%)"};
  }
`;

export const Icon = styled.img`
  position: absolute;
  left: 0.8rem;
  align-self: center;
`;

export const ErrorText = styled.p`
  color: red;
  position: absolute;
  justify-self: end;
  align-self: start;
`;
