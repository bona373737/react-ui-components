import React, { useState, type ChangeEvent, type CSSProperties } from "react";

import {
  wrapperStyle as defaultWrapperStyle,
  labelStyle as defaultLabelStyle,
  inputStyle as defaultInputStyle,
  errorStyle as defaultErrorStyle,
} from "./RealTimeTextInput.css.ts";


interface RealTimeTextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  validate: (value: string) => string;
  getValue: () => string;
  setValue: (value: string) => void;
  wrapperClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  wrapperStyle?: CSSProperties;
  labelStyle?: CSSProperties;
  inputStyle?: CSSProperties;
}

const RealTimeTextInput = ({ 
  label,
  validate,
  getValue,
  setValue,

  wrapperClassName,
  labelClassName,
  inputClassName,
  wrapperStyle,
  labelStyle,
  inputStyle,
  ...props
}: RealTimeTextInputProps) => {
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newInputText = e.target.value;
    setError(validate(newInputText));
    setValue(newInputText);
  };

  return (
    <div
      className={wrapperClassName ?? defaultWrapperStyle}
      style={wrapperStyle}
    >
      <label
        className={labelClassName ?? defaultLabelStyle}
        style={labelStyle}
      >
        {label}
      </label>
      <input
        {...props}
        value={getValue()}
        onChange={handleChange}
        className={inputClassName ?? defaultInputStyle({ error: !!error })}
        style={{
          ...(inputStyle || {}),
        }}
      />
      {error && (
        <div className={defaultErrorStyle} style={{ color: "red" }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default RealTimeTextInput;
