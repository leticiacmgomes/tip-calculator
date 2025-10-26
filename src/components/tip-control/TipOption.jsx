import { useTipCalculatorStore } from "../../store/tipCalculatorStore";
import { TipOptionWrapper } from "./TipOption.styles";

export const TipOption = ({ value }) => {
  const { tip, setTip } = useTipCalculatorStore();
  
  const handleChange = (e) => {
    setTip(Number(e.target.value))
  }

  return (
    <TipOptionWrapper>
      {value}%
      <input
        type="radio"
        name="tip"
        checked={value == tip}
        value={value}
        onChange={handleChange}
      />
    </TipOptionWrapper>
  );
};
