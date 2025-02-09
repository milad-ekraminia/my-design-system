import React, { useRef } from "react";
import { flexRender, HeaderGroup } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/check-box/check-box";
import { FilterSvg } from "@/assets/icons/filter-svg";
import { SortSvg } from "@/assets/icons/sort-svg";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/button/button";
import { PortalDropdownWrapper } from "@/components/ui/dropdown/portal-dropdown-wrapper/portal-dropdown-wrapper";
interface IHeaderProps {
  // type will be set after recieving api form
  headerGroups: HeaderGroup<any>[];
  data: any;
  selectRowsHandler?: (id: number, isAll?: boolean) => void;
  hasCheckbox: boolean;
  selectedRows?: number[];
}

const TableHeaderMemo = ({
  headerGroups,
  selectRowsHandler,
  hasCheckbox,
  selectedRows,
  data,
}: IHeaderProps) => {
  const thRef = useRef<HTMLTableCellElement>(null);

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
  const checkCategoryStatus = () => {
    const total = data.length;
    const activeCount = selectedRows?.length;

    if (activeCount === total) return "active";
    if (activeCount === 0) return "deactive";
    return "semi";
  };
  return (
    <thead className="table-head" data-testid="header">
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className="table-head__row">
          {hasCheckbox ? (
            <td>
              <Checkbox
                onChange={() => {
                  if (hasCheckbox && selectRowsHandler) {
                    selectRowsHandler(-1, true);
                  }
                }}
                checked={
                  checkCategoryStatus() == "active" ||
                  checkCategoryStatus() == "semi"
                }
                status={checkCategoryStatus()}
              />
            </td>
          ) : null}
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
                <PortalDropdownWrapper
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
                </PortalDropdownWrapper>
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
