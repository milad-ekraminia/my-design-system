import React from "react";
import "./textarea.scss";

interface InputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  placeholder?: string;
  rows?: number;
  placeholderItems?: string[];
  placeholderItemsHandler?: (item: string) => void;
  textAreaHandler?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const TextArea: React.FC<InputProps> = ({
  label,
  error,
  placeholder,
  rows = 6,
  placeholderItems = [],
  placeholderItemsHandler = () => {},
  textAreaHandler,
  value,
  onChange,
  ...props
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange) onChange(e); // RHF or parent form control
    if (textAreaHandler) textAreaHandler(e); // Optional custom logic
  };

  return (
    <div className="textarea-container">
      {label && <label htmlFor={props.id ?? props.name}>{label}</label>}
      <textarea
        {...props}
        value={value}
        placeholder={placeholder}
        rows={rows}
        className={`textarea ${error ? "textarea-error" : ""}`}
        onChange={handleChange}
      />
      {placeholderItems.length > 0 && (
        <div className="placeholder-items">
          {placeholderItems.map((item, index) => (
            <button
              type="button"
              className="placeholder-item"
              key={index}
              onClick={() => placeholderItemsHandler(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
};
