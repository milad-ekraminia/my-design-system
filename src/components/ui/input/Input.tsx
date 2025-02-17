import React from "react";
import "./input.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  placeholder?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  placeholder,
  ...props
}) => {
  return (
    <div className="main-input">
      {label && <label htmlFor={props.id ?? props.name}>{label}</label>}
      <div className="main-input__wrapper">
        {leftIcon && (
          <span className="input-icon input-icon-left">{leftIcon}</span>
        )}
        <input
          {...props}
          placeholder={placeholder}
          className={`input ${error ? "input-error" : ""} ${
            leftIcon ? "input-with-left-icon" : ""
          } ${rightIcon ? "input-with-right-icon" : ""}`}
        />
        {rightIcon && (
          <span className="input-icon input-icon-right">{rightIcon}</span>
        )}
      </div>
      {error && <span className="main-input__error-message">{error}</span>}
    </div>
  );
};
