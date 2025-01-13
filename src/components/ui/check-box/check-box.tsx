import React from "react";
import "./Check-box.scss";
interface SharedCheckboxProps {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Checkbox: React.FC<SharedCheckboxProps> = ({
  label,
  checked,
  onChange,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  return (
    <label className="custom-checkbox">
      <input type="checkbox" checked={checked} onChange={handleChange} />
      {label}
    </label>
  );
};
