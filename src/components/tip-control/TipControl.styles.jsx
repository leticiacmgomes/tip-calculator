import { styled } from 'styled-components'

export const TipControlWrapper = styled.div`
    width: 100%;
    display: grid;
    grid-template: repeat(4, auto) / repeat(2, 1fr);
    grid-auto-flow: row;
    gap: 1rem;
    align-self: center;

    @media (min-width: 1200px) {
        grid-template: repeat(2, auto) / repeat(3, 1fr);
    }
`;

export const StyledLabel = styled.p`
    color: hsl(186, 14%, 43%);
    text-transform: capitalize;
    font-weight: 700;
    grid-area: 1 / 1 / 1 / -1;
`;
