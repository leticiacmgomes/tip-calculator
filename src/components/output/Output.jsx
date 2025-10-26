import { useTipCalculatorStore } from "../../store/tipCalculatorStore";
import {
  OutputWrapper,
  StyledWrapper,
  StyledPrice,
  StyledSpan,
  StyledTitle,
  Reset,
} from "./Output.styles";

export const Output = () => {
  const { setBill, bill, setTip, tip, setNumPeople, numPeople } =
    useTipCalculatorStore();

  const hasValues = bill && numPeople;

  const calculateTotals = () => {
    if (!hasValues) return { tipPerPerson: 0, totalPerPerson: 0 };

    const billValue = Number(bill);
    const tipValue = Number(tip);
    const numPeopleValue = Number(numPeople);

    const tipPerPerson = (billValue * tipValue) / 100 / numPeopleValue;
    const totalPerPerson = billValue / numPeople + numPeopleValue;

    return { tipPerPerson, totalPerPerson };
  };

  const { tipPerPerson, totalPerPerson } = calculateTotals();

  const handleReset = () => {
    setBill("");
    setNumPeople("");
    setTip("");
  };
  return (
    <OutputWrapper>
      <StyledWrapper>
        <StyledTitle>Tip Amount</StyledTitle>
        <StyledSpan>/ person</StyledSpan>
        <StyledPrice>${tipPerPerson.toFixed(2)}</StyledPrice>
      </StyledWrapper>

      <StyledWrapper>
        <StyledTitle>Total</StyledTitle>
        <StyledSpan>/ person</StyledSpan>
        <StyledPrice>${totalPerPerson.toFixed(2)}</StyledPrice>
      </StyledWrapper>

      <Reset disabled={!bill && !numPeople && !tip} onClick={handleReset}>
        Reset
      </Reset>
    </OutputWrapper>
  );
};
