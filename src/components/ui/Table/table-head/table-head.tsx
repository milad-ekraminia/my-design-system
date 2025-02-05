import React, { useRef, useState } from "react";
import { flexRender, HeaderGroup } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/check-box/check-box";
import { FilterSvg } from "@/assets/icons/filter-svg";
import { SortSvg } from "@/assets/icons/sort-svg";
import { DropdownWrapper } from "@/components/ui/dropdown-wrapper/drop-down-wrapper";
import SelectInput from "@/components/ui/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapperPortal } from "../../dropdown-wrapper-portal/dropdown-wrapper-portal";
interface IHeaderProps {
  // type will be set after recieving api form
  headerGroups: HeaderGroup<any>[];
}

const TableHeaderMemo = ({ headerGroups }: IHeaderProps) => {
  const [isChecked, setIsChecked] = useState(false);
  const thRef = useRef<HTMLTableCellElement>(null);
  const handleCheckboxChange = (checked: boolean) => {
    setIsChecked(checked);
  };
  const selectOptions = [
    {
      displayName: "Eşittir",
      value: 1,
      id: 1,
    },
    {
      displayName: "Eşit Değildir",
      value: 2,
      id: 2,
    },
    {
      displayName: "Büyük veya Eşittir",
      value: 3,
      id: 3,
    },
    {
      displayName: "Daha Küçük",
      value: 4,
      id: 4,
    },
    {
      displayName: "Küçük veya Eşittir",
      value: 5,
      id: 5,
    },
    {
      displayName: "Boş",
      value: 6,
      id: 6,
    },
    {
      displayName: "Dolu",
      value: 7,
      id: 7,
    },
  ];
  const filterContent = (
    <div className="table-header-filter-content">
      <SelectInput
        placeholder="Eşittir"
        options={selectOptions}
        setValue={() => {}}
      />
      <div className="second-element"></div>
      <Input placeholder="Değeri Gir" />
    </div>
  );

  return (
    <thead className="table-head" data-testid="header">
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
                <DropdownWrapperPortal
                  toggleBtn={<FilterSvg />}
                  closeButton={false}
                  leftOffset={-170}
                  bottomButtons={
                    <div>
                      <Button variant="primary">Filtre</Button>
                      <Button variant="secondary">Sil</Button>
                    </div>
                  }
                >
                  {filterContent}
                </DropdownWrapperPortal>
                <div className={`sort-icon `}>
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
