import { styled } from "styled-components";

export const OutputWrapper = styled.div`
  display: grid;
  gap: 2rem;
  background-color: hsl(183, 100%, 15%);
  padding: 2rem 1.5rem;
  border-radius: 1rem;

  @media (min-width: 1200px) {
    gap: 0;
    grid-row: 1 / -1;
  }
`;

export const StyledWrapper = styled.div`
  display: grid;
  grid-template: auto auto / auto auto;
  grid-auto-flow: column;
  align-self: start;
`;

export const StyledTitle = styled.h2`
  color: white;
  font-weight: 700;
  font-size: 18px;
`;

export const StyledSpan = styled.span`
  color: hsl(184, 14%, 56%);
  font-weight: 700;
`;

export const StyledPrice = styled.span`
  justify-self: end;
  font-size: 2rem;
  color: hsl(172, 67%, 45%);
  font-weight: 700;
`;

export const Reset = styled.button`
  background-color: hsl(172, 67%, 45%);
  color: hsl(183, 100%, 15%);
  border: none;
  border-radius: 0.5rem;
  padding: 0.8rem;
  font-size: 1.2rem;
  font-weight: 700;
  text-transform: uppercase;
  height: fit-content;
  align-self: end;
  cursor: pointer;

  &:hover {
    background-color: hsl(185, 41%, 84%);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.3;
  }
`;
