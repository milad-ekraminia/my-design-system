import { useState } from "react";
import "./select-input.scss";
import { ChevronDownIcon } from "@/assets/icons/chevron-down";
import { CheckIcon } from "@/assets/icons/check-icon";

interface DropDownOptionsType {
  displayName: string;
  value: number;
  id: number;
}

interface DropDownProps {
  placeholder?: string;
  label?: string;
  options: DropDownOptionsType[];
  setValue: any;
  disabled?: boolean;
  openDirection?: "up" | "down";
}

const SelectInput = ({
  placeholder,
  label,
  options,
  setValue,
  disabled,
  openDirection = "down",
}: DropDownProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | string | null>(
    null
  );

  const handleOpenDropdown = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleSelectOption = (option: DropDownOptionsType) => {
    setIsOpen(false);
    setSelectedOption(option.value);
    setValue(option.value);
  };

  return (
    <>
      <div className="select-input">
        {label && (
          <label className="select-label" htmlFor="dropdown">
            {label}
          </label>
        )}
        <button id="dropdown" className="select" onClick={handleOpenDropdown}>
          {selectedOption
            ? options.find((option) => option.value === selectedOption)
                ?.displayName
            : placeholder}
          <ChevronDownIcon />
        </button>
        {isOpen && (
          <ul
            className={`select-dropdown ${
              openDirection === "up" ? "dropdown-up" : "dropdown-down"
            }`}
          >
            {options.map((option) => (
              <li className="dropdown-item" key={option.id}>
                <button
                  className={`dropdown-option ${
                    selectedOption === option.value
                      ? "dropdown-option-selected"
                      : ""
                  }`}
                  onClick={() => handleSelectOption(option)}
                >
                  {option.displayName}
                  {selectedOption === option.value && <CheckIcon />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {isOpen && (
        <button
          onClick={() => setIsOpen(false)}
          className="select-input-outside-click"
        ></button>
      )}
    </>
  );
};

export default SelectInput;
