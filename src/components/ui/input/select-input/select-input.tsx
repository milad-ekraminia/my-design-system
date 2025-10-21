import { CheckIconSvg } from "@/assets/icons/check-svg";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { useEffect, useRef, useState } from "react";
import "./select-input.scss";
import SkeletonLoader from "../../skeleton/skeleton-loader";
import { ChevronUpSvg } from "@/assets/icons/chevron-up-svg";
interface DropDownOptionsType {
  displayName?: string;
  label?: string;
  value: number | string;
  id: string | number;
}

interface DropDownProps {
  placeholder?: string;
  label?: string;
  options: DropDownOptionsType[];
  setValue?: any;
  disabled?: boolean;
  openDirection?: "up" | "down";
  selected?: number | string;
  dummySet?: (e: any) => void;
  error?: string;
  isLoading?: boolean;
  required?: boolean;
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
  error,
  isLoading = false,
  required = false, // ✅ default false
}: DropDownProps) => {
  const selectRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<
    number | string | undefined
  >();

  useEffect(() => {
    setSelectedOption(selected);
  }, [selected]);
  useEffect(() => {
    if (!selected) {
      setSelectedOption(undefined);
      setIsOpen(false);
    }
  }, [selected]);
  const handleOpenDropdown = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleSelectOption = (option: DropDownOptionsType) => {
    setIsOpen(false);
    setSelectedOption(option.value || option?.id);

    if (dummySet) dummySet(option.value);
    setValue(option.value || option?.id);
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
  const value = options?.find((option) => option.value === selectedOption);

  return (
    <div
      className={getClassNames("select-input", [[!!isLoading, "loading"]])}
      ref={selectRef}
    >
      {label && (
        <label className="select-input__label" htmlFor="dropdown">
          {label}
          {required && <span className="select-input__required">*</span>}
        </label>
      )}
      {isLoading ? (
        <SkeletonLoader label="yükleniyor" />
      ) : (
        <button
          id="dropdown"
          className={getClassNames("select-input__select", [
            [!selectedOption, "placeholder"],
            [!!error, "error"],
            [!!isLoading, "loading"],
          ])}
          onClick={handleOpenDropdown}
          type="button"
        >
          {selectedOption && value
            ? value?.displayName || value?.label
            : placeholder}
          {isOpen ? <ChevronUpSvg /> : <ChevronDownSvg />}
        </button>
      )}
      {isOpen && options?.length ? (
        <ul
          className={`select-input__dropdown ${
            openDirection === "up" ? "dropdown-up" : "dropdown-down"
          }`}
        >
          {options.map((option) => (
            <li className="dropdown-item" key={option.id}>
              <button
                className={`dropdown-option ${
                  selectedOption === option.value ||
                  selectedOption === option.id
                    ? "dropdown-option-selected"
                    : ""
                }`}
                onClick={() => handleSelectOption(option)}
              >
                {option.displayName || option?.label}
                {selectedOption === option.value && <CheckIconSvg />}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {error && <span className="select-input__error-message">{error}</span>}
    </div>
  );
};

export default SelectInput;
