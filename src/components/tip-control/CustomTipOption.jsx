import { CustomTipOptionWrapper, CustomTip } from "./CustomTipOption.styles";
import { useTipCalculatorStore } from "../../store/tipCalculatorStore";

export const CustomTipOption = ({ tips }) => {
  const { setTip, tip } = useTipCalculatorStore();
  const displayValue = tips.includes(tip) ? '' : tip
  const handleChange = (e) => {
    setTip(Number(e.target.value))
  }

  return (
    <CustomTipOptionWrapper htmlFor="custom-tip">
      <CustomTip
        id="custom-tip"
        type="number"
        placeholder="Custom"
        onChange={handleChange}
        value={displayValue}
      />
    </CustomTipOptionWrapper>
  );
};
