import React from "react";
import "./button.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: string | React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "tertiary" | "full" | "danger" | "rounded";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  leftIcon,
  rightIcon,
  onClick,
  disabled,
  variant = "primary",
  ...props
}) => {
  const hasText =
    typeof children === "string" || React.isValidElement(children);

  return (
    <button
      className={`custom-button custom-button-${variant} ${
        disabled ? "disabled" : ""
      }`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {leftIcon && <span className="icon">{leftIcon}</span>}
      {hasText && <span className="label">{children}</span>}
      {rightIcon && <span className="icon">{rightIcon}</span>}
    </button>
  );
};
