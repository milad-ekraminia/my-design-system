import React, { useCallback, useRef } from "react";
import {
  ColumnDef,
  getCoreRowModel,
  Row,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { ITableProps } from "@/types/components/ui/table";
import TableHeader from "./table-head/tableHead";
import TableRow from "./table-row/TableRow";
import "./table.scss";
import { Button } from "../button/Button";
import { ListSvg } from "@/assets/icons/list-svg";
import { DownloadSvg } from "@/assets/icons/download-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { DropdownWrapper } from "../dropdown-wrapper/DropDownWrapper";
import { Input } from "../input/Input";
import { SearchSvg } from "@/assets/icons/search-icon";
import { Checkbox } from "../check-box/Checkbox";

const Table = <T,>({
  title,
  isLoading,
  data,
  columns,
  renderLoading,
  maxHeight,
}: ITableProps<T>) => {
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const table = useReactTable<T>({
    data: data,
    columns: columns as ColumnDef<T>[],

    getCoreRowModel: getCoreRowModel(),
  });
  const { rows } = table.getRowModel();
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => 40,
    getScrollElement: () => tableContainerRef.current,
    overscan: 5,
  });
  const renderNotExist = useCallback(
    () => (
      <div className="text-center no-data">
        <p>موردی یافت نشد</p>
      </div>
    ),
    [data?.length, isLoading]
  );
  const searchContent = (
    <div className="disa-aktar">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
      <div className="disa-aktar__list">
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="table-wrapper">
      <div className="table-wrapper__header">
        <span className="table-wrapper__header-title">{title}</span>
        <div className="table-wrapper__header-actions">
          <Button onClick={() => {}} variant="secondary" leftIcon={<ListSvg />}>
            <span className="">Operasyonlar</span>
          </Button>
          <DropdownWrapper
            title="Listelenecek Sütunlar"
            toggleBtn={
              <Button onClick={() => {}} leftIcon={<DownloadSvg />}>
                <span className="">Dışa Aktar</span>
              </Button>
            }
            closeButton={true}
            leftOffset="-70px"
            bottomButtons={
              <div>
                <Button variant="primary">Filtre</Button>
                <Button variant="secondary">Sil</Button>
              </div>
            }
          >
            {searchContent}
          </DropdownWrapper>

          <Button leftIcon={<SettingSvg />} variant="secondary" />
        </div>
      </div>
      <div
        tabIndex={1}
        data-testid="table"
        ref={tableContainerRef}
        className={`table-container`}
        onMouseLeave={() => {}}
        onMouseDown={(e) => {
          console.log(e);
        }}
      >
        <table className="table-x">
          <TableHeader headerGroups={table.getHeaderGroups()} />
          <tbody
            className="table-body"
            style={{
              maxHeight: maxHeight,
            }}
          >
            {isLoading && (
              <tr>
                <td colSpan={columns.length} className="loading-row">
                  {renderLoading?.()}
                </td>
              </tr>
            )}
            {(data?.length || 0) > 0 || (!isLoading && renderNotExist())}

            {rowVirtualizer.getVirtualItems().length > 0 &&
              data?.length > 0 &&
              rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const row = rows[virtualRow.index] as Row<T>;

                return (
                  <React.Fragment key={row.id}>
                    <TableRow
                      key={virtualRow.index}
                      rowIndex={virtualRow.index}
                      data-testid={`row-${virtualRow.index}`}
                      onClick={() => {}}
                      columns={columns}
                      rowVirtualizer={rowVirtualizer}
                      virtualRow={virtualRow}
                      row={row}
                    />
                  </React.Fragment>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
