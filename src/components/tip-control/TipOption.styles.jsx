import { styled } from 'styled-components'

export const TipOptionWrapper = styled.label`
    background-color: hsl(183, 100%, 15%);
    color: white;
    text-align: center;
    font-size: 24px;
    font-weight: 700;
    padding: 0.8rem 0;
    border-radius: 0.5rem;
    cursor: pointer;
    display: grid;
    place-items: center;

    & input {
        display: none;
    }

    &:hover {
        background-color: hsl(185, 41%, 84%);
        color: hsl(183, 100%, 15%)
    }

    &:has(input:checked) {
        background-color: hsl(172, 67%, 45%);
        color: hsl(183, 100%, 15%);
    }
`;