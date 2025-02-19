import { useEffect, useRef, useState } from "react";
import "./select-input.scss";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { CheckIconSvg } from "@/assets/icons/check-svg";
import { getClassNames } from "@/helpers/get-class-names";

interface DropDownOptionsType {
  displayName: string;
  value: number;
  id: number;
}

interface DropDownProps {
  placeholder?: string;
  label?: string;
  options: DropDownOptionsType[];
  // WILL BE ADDED WHEN IMPLEMENTING REACT HOOK FORM
  setValue?: any;
  disabled?: boolean;
  openDirection?: "up" | "down";
  selected?: number;
  dummySet?: (e: number | undefined) => void;
}

const SelectInput = ({
  placeholder,
  label,
  options,
  setValue,
  disabled,
  openDirection = "down",
  selected = undefined,
  dummySet,
}: DropDownProps) => {
  const selectRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | undefined>(
    selected
  );
  const handleOpenDropdown = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleSelectOption = (option: DropDownOptionsType) => {
    setIsOpen(false);
    setSelectedOption(option.value);
    if (dummySet) dummySet(option.value);
    setValue(option.value);
  };
  const closeDropdown = () => setIsOpen(false);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div className="select-input" ref={selectRef}>
      {label && (
        <label className="select-input__label" htmlFor="dropdown">
          {label}
        </label>
      )}
      <button
        id="dropdown"
        className={getClassNames("select-input__select", [
          [!selectedOption, "placeholder"],
        ])}
        onClick={handleOpenDropdown}
      >
        {selectedOption
          ? options.find((option) => option.value === selectedOption)
              ?.displayName
          : placeholder}
        <ChevronDownSvg />
      </button>
      {isOpen && (
        <ul
          className={`select-input__dropdown ${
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
                {selectedOption === option.value && <CheckIconSvg />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SelectInput;
