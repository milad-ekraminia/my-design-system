import React from "react";
import "./textarea.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  placeholder?: string;
}

export const TextArea: React.FC<InputProps> = ({
  label,
  error,
  placeholder,
  ...props
}) => {
  return (
    <div className="textarea-container">
      {label && <label htmlFor={props.id ?? props.name}>{label}</label>}
      <textarea
        {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        placeholder={placeholder}
        className={`textarea ${error ? "textarea-error" : ""} `}
      />
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
};
