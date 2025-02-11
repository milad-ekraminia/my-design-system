import React, { useRef } from "react";
import { flexRender, HeaderGroup } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/check-box/check-box";
import { FilterSvg } from "@/assets/icons/filter-svg";
import { SortSvg } from "@/assets/icons/sort-svg";
import { Button } from "@/components/ui/button/button";
import { PortalDropdownWrapper } from "@/components/ui/dropdown/portal-dropdown-wrapper/portal-dropdown-wrapper";
interface IHeaderProps {
  // type will be set after recieving api form
  headerGroups: HeaderGroup<any>[];
  data: any;
  selectRowsHandler?: (id: number, isAll?: boolean) => void;
  hasCheckbox: boolean;
  selectedRows?: number[];
  hasRadio: boolean;
}

const TableHeaderMemo = ({
  headerGroups,
  selectRowsHandler,
  hasCheckbox,
  selectedRows,
  data,
  hasRadio,
}: IHeaderProps) => {
  const thRef = useRef<HTMLTableCellElement>(null);

  const checkCategoryStatus = () => {
    const total = data.length;
    const activeCount = selectedRows?.length;

    if (activeCount === total) return "active";
    if (activeCount === 0) return "deactive";
    return "semi";
  };
  const onFilterChange = (id: number, value: number | string) => {
    console.log(id, value);
  };
  console.log("🚀 ~ onFilterChange ~ headerGroups:", headerGroups);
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
          {hasRadio ? <td></td> : null}
          {headerGroup.headers.map((header) => {
            const filterComponent = (header?.column?.columnDef as any)?.filterComponent || null;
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
                {filterComponent && (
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
                    {filterComponent((value: string | number) =>
                      onFilterChange(Number(header.column.id), value)
                    )}
                  </PortalDropdownWrapper>
                )}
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
