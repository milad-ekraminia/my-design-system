import React from "react";
import "./Button.scss";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string; // Button text
  leftIcon?: React.ReactNode; 
  rightIcon?: React.ReactNode; 
  onClick?: () => void; 
  disabled?: boolean; 
}

export const Button: React.FC<ButtonProps> = ({
  label,
  leftIcon,
  rightIcon,
  onClick,
  disabled,
  ...props
}) => {
  return (
    <button
      className={`button moz-left ${disabled ? "button-disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {leftIcon && (
        <span className="button-icon button-icon-left">{leftIcon}</span>
      )}
      <span className="button-label">{label}</span>
      {rightIcon && (
        <span className="button-icon button-icon-right">{rightIcon}</span>
      )}
    </button>
  );
};


