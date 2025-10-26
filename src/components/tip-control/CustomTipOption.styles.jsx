import { styled } from "styled-components";

export const CustomTipOptionWrapper = styled.label`
  & input[type="radio"] {
    display: none;
  }

`;

export const CustomTip = styled.input`
  width: 100%;
  height: 100%;
  background-color: hsl(189, 47%, 97%);
  border-radius: 0.5rem;
  text-align: center;
  font-weight: 700;
  font-size: 24px;
  border: none;
  cursor: pointer;

  &::placeholder {
    color: hsl(184, 14%, 56%);
  }

  &:focus, &:hover {
    outline: none;
    border: solid 2px hsl(172, 67%, 45%);
  }
`;
