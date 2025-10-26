
import { styled } from "styled-components";

export const CalculatorWrapper = styled.div`
  width: 100%;
  padding: 2rem;
  background-color: white;
  border-radius: 1rem;
  display: grid;
  gap: 3rem;
  justify-self: center;

  @media (min-width: 1200px) {
    column-gap: 5rem;
    width: 60%;
    padding: 3rem;
    grid-template: repeat(3, auto) / repeat(2, 1fr);
    grid-auto-flow: column;
  }
`;
