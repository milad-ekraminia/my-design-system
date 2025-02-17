import { useState } from "react";
import { DotsGridSvg } from "@/assets/icons/dots-grid-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";
import { notificationColumns } from "@/helpers/data/notification";
import { Checkbox } from "@/components/ui/input/check-box/check-box";

const SearchContent = () => {
  // Manage checked states for each column
  const [checkedColumns, setCheckedColumns] = useState<Record<string, boolean>>(
    () =>
      notificationColumns.reduce((acc, column) => {
        acc[column.accessorKey] = false;
        return acc;
      }, {} as Record<string, boolean>)
  );

  // Check if all checkboxes are selected
  const allChecked = Object.values(checkedColumns).every(Boolean);

  // Handle toggle for individual checkboxes
  const toggleCheckbox = (key: string) => {
    setCheckedColumns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Toggle all checkboxes
  const toggleAll = () => {
    const newCheckedState = !allChecked;
    setCheckedColumns(
      notificationColumns.reduce((acc, column) => {
        acc[column.accessorKey] = newCheckedState;
        return acc;
      }, {} as Record<string, boolean>)
    );
  };

  return (
    <div className="export">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
      <div className="export__list">
        {/* Select All Checkbox */}
        <div className="export__list-item">
          <Checkbox onChange={toggleAll} checked={allChecked} />
          <span>Tümünü Seç</span>
        </div>

        {/* Individual Checkboxes */}
        {notificationColumns.map((item) => (
          <div className="export__list-item" key={item.accessorKey}>
            <DotsGridSvg />
            <Checkbox
              onChange={() => toggleCheckbox(item.accessorKey)}
              checked={checkedColumns[item.accessorKey]}
            />
            <span>{item.header}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchContent;
