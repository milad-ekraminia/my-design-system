import React from "react";
import "./Button.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: string | React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "tertiary";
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
      className={`button button-${variant} ${
        disabled ? "button-disabled" : ""
      }`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {(leftIcon ) && (
        <span className="button-icon button-icon-left">{leftIcon}</span>
      )}
      {hasText && <span className="button-label">{children}</span>}
      {rightIcon && (
        <span className="button-icon button-icon-right">{rightIcon}</span>
      )}
    </button>
  );
};
