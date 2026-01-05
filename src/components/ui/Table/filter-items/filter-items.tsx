import { tableFilterOptions } from "@/helpers/data/table-options";
import { Input } from "../../input/Input";
import { useEffect, useRef, useState } from "react";
import SelectInput from "../../input/select-input/select-input";
import FilterDateInput from "../../input/date-input/filter-date-input";
interface TextFilterProps {
  columnKey: string; // like "username", "email", etc.
  value: string; // current filter value
  filterType: string; // current filter type (e.g. "equals", "like")
  onFilterChange: (
    key: string,
    filterType: string,
    value: string | number | { start?: string; end?: string }
  ) => void;
}
export const DateRangeFilter = ({
  value,
  onFilterChange,
  type,
}: {
  value: { start?: string; end?: string };
  onFilterChange: (
    key: string,
    filterType: string,
    value: string | number | { start?: string; end?: string }
  ) => void;
  type: string;
}) => {
  const handleStartChange = (dateObj: any) => {
    const newStart = dateObj?.format("YYYY-MM-DD HH:mm:ss") || "";

    onFilterChange(type, "between", {
      ...value,
      start: newStart,
    });
  };

  const handleEndChange = (dateObj: any) => {
    const newEnd = dateObj?.format("YYYY-MM-DD HH:mm:ss") || "";
    onFilterChange(type, "between", {
      ...value,
      end: newEnd,
    });
  };

  return (
    <div className="table-header-filter-content">
      <FilterDateInput
        value={value.start}
        onChange={handleStartChange}
        hasTime
        dateFormat="YYYY-MM-DD HH:mm:ss"
        hideSeconds={false}
      />
      <FilterDateInput
        value={value.end}
        onChange={handleEndChange}
        hasTime
        dateFormat="YYYY-MM-DD HH:mm:ss"
        hideSeconds={false}
      />
    </div>
  );
};



const DEBOUNCE_MS = 400;

export function TextFilter({
  columnKey,
  value,
  filterType,
  onFilterChange,
}: Readonly<TextFilterProps>) {
  const [selectedType, setSelectedType] = useState(filterType || "equals");
  const [inputValue, setInputValue] = useState(value || "");

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // sync from parent (reset, clear filters, etc.)
  useEffect(() => {
    setSelectedType(filterType || "equals");
    setInputValue(value || "");
  }, [filterType, value]);

  const handleSelectChange = (newType: string) => {
    setSelectedType(newType);

    // cancel pending debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (newType === "isNull" || newType === "isNotNull") {
      onFilterChange(columnKey, newType, " ");
      return;
    }

    // immediately apply current value
    onFilterChange(columnKey, newType, inputValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    // clear previous debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      onFilterChange(columnKey, selectedType, newValue);
    }, DEBOUNCE_MS);
  };

  // cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  return (
    <div className="table-header-filter-content">
      <SelectInput
        selected={selectedType}
        setValue={handleSelectChange}
        placeholder="Seçiniz"
        options={tableFilterOptions}
      />

      {!["isNull", "isNotNull"].includes(selectedType) && (
        <Input
          type="text"
          placeholder="Değeri Gir"
          value={inputValue}
          onChange={handleInputChange}
        />
      )}
    </div>
  );
}