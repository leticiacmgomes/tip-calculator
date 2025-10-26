import { useState } from "react";
import { validate } from "../../hooks/validate";

import {
  InputWrapper,
  StyledLabel,
  StyledInputWrapper,
  StyledInput,
  Icon,
  ErrorText,
} from "./Input.styles";

export const Input = ({ id, labelText, icon, value, onChange }) => {
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const newValue = e.target.value;
    const newError = validate(newValue);
    setError(newError);
    onChange(Number(e.target.value));
  };

  return (
    <InputWrapper>
      <StyledLabel htmlFor={id}>{labelText}</StyledLabel>
      <StyledInputWrapper>
        <StyledInput
          $error={error}
          id={id}
          type="number"
          value={value}
          onChange={handleChange}
          placeholder="0"
        />
        <Icon src={icon} />
      </StyledInputWrapper>
      {error && <ErrorText>{error}</ErrorText>}
    </InputWrapper>
  );
};
