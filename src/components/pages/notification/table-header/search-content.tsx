import { useState } from "react";
import { DotsGridSvg } from "@/assets/icons/dots-grid-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";
import { notificationColumns } from "@/helpers/data/notification";
import { Checkbox } from "@/components/ui/input/check-box/check-box";

const SearchContent = () => {
  const [selectedRows, setSelectedRows] = useState<string[]>([
    ...notificationColumns.map((row) => row.accessorKey),
  ]);

  const selectRowsHandler = (accessorKey: string, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === notificationColumns.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (selectedRows.includes(accessorKey)) {
        setSelectedRows(selectedRows.filter((rowId) => rowId !== accessorKey));
      } else {
        setSelectedRows([...selectedRows, accessorKey]);
      }
    }
  };
  const selectAllRows = () => {
    setSelectedRows(notificationColumns.map((row) => row.accessorKey));
  };
  const deselectAllRows = () => {
    setSelectedRows([]);
  };
  const checkStatus = () => {
    const total = notificationColumns.length;
    const activeCount = selectedRows.length;

    if (activeCount === total) return "active";
    if (activeCount === 0) return "deactive";
    return "semi";
  };
  return (
    <div className="export">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
      <div className="export__list">
        {/* Select All Checkbox */}
        <div className="export__list-item">
          <Checkbox
            onChange={() => selectRowsHandler("all", true)}
            checked={checkStatus() == "active" || checkStatus() == "semi"}
            status={checkStatus()}
          />
          <span>Tümünü Seç</span>
        </div>

        {/* Individual Checkboxes */}
        {notificationColumns.map((item) => (
          <div className="export__list-item" key={item.accessorKey}>
            <DotsGridSvg />
            <Checkbox
              onChange={() => {
                selectRowsHandler(item.accessorKey);
              }}
              checked={selectedRows.includes(item.accessorKey)}
            />
            <span>{item.header}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchContent;
