import { useState } from "react";
import "./selectInput.scss";
import { ChevronDownIcon } from "@/assets/icons/chevron-down";
import { CheckIcon } from "@/assets/icons/check-icon";

interface DropDownOptionsType {
  displayName: string;
  value: number;
  id: number;
}

interface DropDownProps {
  label: string;
  options: DropDownOptionsType[];
  // Type will be added based RHF types
  setValue: any;
  disabled?: boolean;
}
//TODO: CONSIDER ADDING USEWATCH TO CONTROL ACTIVE TITLE AND REPLACE OPTIONS WITH DUMMY DATA
const SelectInput = ({
  label = "test",
  options,
  setValue,
  disabled,
}: DropDownProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | string | null>(
    null
  );

  const selectOptions = [
    {
      displayName: "Test 1",
      value: 1,
      id: 1,
    },
    {
      displayName: "Test 2",
      value: 2,
      id: 2,
    },
    {
      displayName: "Test 3",
      value: 3,
      id: 3,
    },
    {
      displayName: "Test 4",
      value: 4,
      id: 4,
    },
    {
      displayName: "Test 5",
      value: 5,
      id: 5,
    },
    {
      displayName: "Test 6",
      value: 6,
      id: 6,
    },
  ];

  const handleOpenDropdown = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleSelectOption = (option: DropDownOptionsType) => {
    setIsOpen(!isOpen);
    setSelectedOption(option.value);
    setValue(option.value);
  };
  return (
    <>
      <div className="select-input">
        {label && (
          <label className="select-input-label" htmlFor="dropdown">
            {label}
          </label>
        )}
        <button
          id="dropdown"
          className="select-input-select"
          onClick={handleOpenDropdown}
        >
          {selectedOption
            ? selectOptions?.find(
                (option: DropDownOptionsType) => option.value === selectedOption
              )?.displayName
            : label}
          <ChevronDownIcon />
        </button>
        {isOpen && (
          <div className="select-input-dropdown">
            {selectOptions.map((option: DropDownOptionsType) => (
              <button
                key={option.id}
                className={`select-input-options ${
                  selectedOption === option.value
                    ? "select-input-selected-option"
                    : ""
                }`}
                onClick={() => handleSelectOption(option)}
              >
                {option.displayName}
                {selectedOption === option.value && <CheckIcon />}
              </button>
            ))}
          </div>
        )}
      </div>
      {isOpen && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="select-input-outside-click"
        ></button>
      )}
    </>
  );
};

export default SelectInput;
