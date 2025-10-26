import { TipOption } from "./TipOption";
import { CustomTipOption } from "./CustomTipOption";

import { TipControlWrapper, StyledLabel } from "./TipControl.styles";

export const TipControl = () => {
  const tipOptions = [5, 10, 15, 25, 50];

  return (
    <TipControlWrapper>
      <StyledLabel>select tip %</StyledLabel>
      {tipOptions.map((tip) => (
        <TipOption key={tip} value={tip} />
      ))}

      <CustomTipOption tips={tipOptions} />
    </TipControlWrapper>
  );
};
