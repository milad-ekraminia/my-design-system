import React, { useCallback, useRef, useState } from "react";
import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { ITableProps } from "@/types/components/ui/table";
import TableHeader from "./table-head/table-head";
import TableRow from "./table-row/table-row";
import "./table.scss";
import { DownloadSvg } from "@/assets/icons/download-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { DropdownWrapper } from "@/components/ui/dropdown-wrapper/drop-down-wrapper";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Checkbox } from "@/components/ui/check-box/check-box";
import { Operations } from "./operations/operations";
import { Button } from "@/components/ui/button/button";
import Pagination from "@/components/ui/pagination/Pagination";
import { Input } from "@/components/ui/input/Input";

const Table = <T,>({
  title,
  isLoading,
  data,
  columns,
  renderLoading,
  maxHeight,
  showButtons = true,
}: ITableProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  const table = useReactTable<T>({
    data: data,
    columns: columns as ColumnDef<T>[],
    getCoreRowModel: getCoreRowModel(),
  });
  const { rows } = table.getRowModel();
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => 33, //estimate row height for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 5,
  });
  const renderNotExist = useCallback(
    () => (
      <div className="text-center no-data">
        <p>موردی یافت نشد</p>
      </div>
    ),
    []
  );
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  // todo if the dropdown is same in whole project move to component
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
        {showButtons && (
          <div className="table-wrapper__header-actions">
            <Operations />
            <Button onClick={() => {}} leftIcon={<DownloadSvg />}>
              <span className="">Dışa Aktar</span>
            </Button>
            <DropdownWrapper
              title="Listelenecek Sütunlar"
              toggleBtn={
                <Button leftIcon={<SettingSvg />} variant="secondary" />
              }
              closeButton={true}
              leftOffset="-250px"
              bottomButtons={
                <div>
                  <Button variant="primary">Filtre</Button>
                  <Button variant="secondary">Sil</Button>
                </div>
              }
            >
              {searchContent}
            </DropdownWrapper>
          </div>
        )}
      </div>
      <div
        ref={tableContainerRef}
        className={`table-container`}
        style={{ height: rows.length * 40 }}
        onMouseLeave={() => {}}
        onMouseDown={() => {}}
      >
        <table className="table-x">
          <TableHeader headerGroups={table.getHeaderGroups()} />
          <tbody
            className="table-body"
            style={{
              maxHeight: maxHeight,
              height: `${rowVirtualizer.getTotalSize()}px`,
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
                const row = rows[virtualRow.index];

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
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        hasCount={true}
      />
    </div>
  );
};

export default Table;
