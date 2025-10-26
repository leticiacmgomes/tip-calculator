import { useTipCalculatorStore } from "../../store/tipCalculatorStore";

import { Input } from "../ui/Input";
import { TipControl } from "../tip-control/TipControl";
import { Output } from "../output/Output";

import { CalculatorWrapper } from "./Calculator.styles";

import iconDollar from "../../assets/images/icon-dollar.svg";
import iconPerson from "../../assets/images/icon-person.svg";

export const Calculator = () => {
  const { setBill, setNumPeople, bill, numPeople } = useTipCalculatorStore();

  return (
    <CalculatorWrapper>
      <Input
        id="bill"
        value={bill}
        labelText="bill"
        icon={iconDollar}
        onChange={setBill}
      />
      <TipControl />
      <Input
        id="numPeople"
        value={numPeople}
        labelText="number of people"
        icon={iconPerson}
        onChange={setNumPeople}
      />
      <Output />
    </CalculatorWrapper>
  );
};
