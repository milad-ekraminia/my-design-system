import React, { useRef, useState } from "react";
import { flexRender, HeaderGroup } from "@tanstack/react-table";
import { Checkbox } from "../../check-box/Checkbox";
import { FilterSvg } from "@/assets/icons/filter-svg";
import { SortSvg } from "@/assets/icons/sort-svg";
import { DropdownWrapper } from "../../dropdown-wrapper/DropDownWrapper";
import SelectInput from "../../select-input/SelectInput";
import { Input } from "../../input/Input";
import { Button } from "../../button/Button";

interface IHeaderProps<T> {
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  backgroundColor?: string;
  color?: string;
  headerGroups: HeaderGroup<T>[];
}

const TableHeaderMemo = <T,>({
  onClick,
  headerGroups,
  backgroundColor,
  color,
}: IHeaderProps<T>) => {
  const [isChecked, setIsChecked] = useState(false);
  const thRef = useRef<HTMLTableCellElement>(null);
  const handleCheckboxChange = (checked: boolean) => {
    setIsChecked(checked);
  };

  const filterContent = (
    <div className="filter-content">
      <SelectInput label="Test" options={[]} setValue={() => {}} />
      <div className="second-element"></div>
      <Input placeholder="Değeri Gir" />
    </div>
  );

  return (
    <thead
      className="table-head"
      onClick={onClick}
      data-testid="header"
      style={{
        display: "grid",
        position: "sticky",
        top: 0,
        zIndex: 1,
        backgroundColor: backgroundColor,
        color: color,
      }}
    >
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className="table-head__row">
          <td>
            <Checkbox checked={isChecked} onChange={handleCheckboxChange} />
          </td>
          {headerGroup.headers.map((header) => {
            return (
              <th
                key={header.id}
                colSpan={header.colSpan}
                style={{ width: header.getSize() }}
                ref={thRef}
              >
                {header.isPlaceholder ? null : (
                  <div>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </div>
                )}
                <DropdownWrapper
                  toggleBtn={<FilterSvg />}
                  closeButton={false}
                  leftOffset="-70px"
                  bottomButtons={
                    <div>
                      <Button variant="primary">Filtre</Button>
                      <Button variant="secondary">Sil</Button>
                    </div>
                  }
                >
                  {filterContent}
                </DropdownWrapper>
                <div onClick={() => {}} className={`sort-icon `}>
                  <SortSvg />
                </div>
              </th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
};
const TableHeader = React.memo(TableHeaderMemo);

export default TableHeader;
