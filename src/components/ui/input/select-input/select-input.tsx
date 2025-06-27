import { CheckIconSvg } from "@/assets/icons/check-svg";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { useEffect, useRef, useState } from "react";
import "./select-input.scss";
import { useTranslation } from "react-i18next";
interface DropDownOptionsType {
  displayName: string;
  value: number | string;
  id: string | number;
  label?: string;
}

interface DropDownProps {
  placeholder?: string;
  label?: string;
  options: DropDownOptionsType[];
  setValue?: any;
  disabled?: boolean;
  openDirection?: "up" | "down";
  selected?: number | string;
  dummySet?: (e: number | string | undefined) => void;
  error?: string;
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
}: DropDownProps) => {
  const selectRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<
    number | string | undefined
  >();
  const { t } = useTranslation();

  useEffect(() => {
    setSelectedOption(selected);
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
  return (
    <div className="select-input" ref={selectRef}>
      {label && (
          //Todo: Uncomment the line below when translation is ready
        <label className="select-input__label" htmlFor="dropdown">
          {/* {t(`Enum.${label}`)} */}
        {label}
        </label>
      )}
      <button
        id="dropdown"
        className={getClassNames("select-input__select", [
          [!selectedOption, "placeholder"],
          [!!error, "error"],
        ])}
        onClick={handleOpenDropdown}
        type="button"
      >
        {selectedOption
          ? t(
              `Enum.${
                options?.find((option: any) => option.value === selectedOption)
                  ?.displayName ||
                options?.find((option) => option?.id === selectedOption)
                  ?.label ||
                ""
              }`,
              {
                defaultValue:
                  options?.find(
                    (option: any) => option.value === selectedOption
                  )?.displayName ||
                  options?.find((option) => option?.id === selectedOption)
                    ?.label ||
                  "",
              }
            )
          : t(placeholder || "")}
        <ChevronDownSvg />
      </button>
      {isOpen && (
        <ul
          className={`select-input__dropdown ${
            openDirection === "up" ? "dropdown-up" : "dropdown-down"
          }`}
        >
          {options.map((option: any) => (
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
                {t(`Enum.${option.displayName ?? option?.label}`)}

                {selectedOption === option.value && <CheckIconSvg />}
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && <span className="select-input__error-message">{t(error)}</span>}
    </div>
  );
};

export default SelectInput;
