import { tableFilterOptions } from "@/helpers/data/table-options";
import DateInput from "../../input/date-input/date-input";
import { Input } from "../../input/Input";
import { useEffect, useState } from "react";
import SelectInput from "../../input/select-input/select-input";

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
    const newStart = dateObj?.format("YYYY-MM-DD") || "";
    console.log("🚀 ~ handleStartChange ~ newStart:", newStart)

    onFilterChange(type, "between", {
      ...value,
      start: newStart,
    });
    console.log("🚀 ~ handleStartChange ~ onFilterChange:", value);
  };

  const handleEndChange = (dateObj: any) => {
    const newEnd = dateObj?.format("YYYY-MM-DD") || "";
    onFilterChange(type, "between", {
      ...value,
      end: newEnd,
    });
  };
  console.log("🚀 ~ handleEndChange ~ value:", value)

  return (
    <div className="table-header-filter-content">
      <DateInput
        value={value.start}
        onChange={handleStartChange}
        // hasTime
        // dateFormat="YYYY-MM-DD HH:mm"
      />
      <DateInput
        value={value.end}
        onChange={handleEndChange}
        // hasTime
        // dateFormat="YYYY-MM-DD HH:mm"
      />
    </div>
  );
};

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

export function TextFilter({
  columnKey,
  value,
  filterType,
  onFilterChange,
}: Readonly<TextFilterProps>) {
  const [selectedType, setSelectedType] = useState(filterType || "equals");
  const [inputValue, setInputValue] = useState(value || "");
  
  useEffect(() => {
    // Sync state with props if parent resets them
    setSelectedType(filterType || "equals");
    setInputValue(value || "");
  }, [filterType, value]);
  
  const handleSelectChange = (newType: string) => {
    if (newType === "isNull" || newType === "isNotNull") {
      onFilterChange(columnKey, newType, "");
    } else {
      onFilterChange(columnKey, newType, value);
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    // Send immediately to parent
    onFilterChange(columnKey, selectedType, newValue);
  };
  useEffect(() => {
    console.log("🚀 ~ selectedType:", selectedType , inputValue , value)
    setSelectedType(filterType || "equals");
    setInputValue(value || "");
  }, [filterType, value]);
  return (
    <div className="table-header-filter-content">
      <SelectInput
        selected={selectedType}
        setValue={handleSelectChange}
        placeholder="Eşittir"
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
