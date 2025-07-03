import React, { useCallback, useRef, useState } from "react";
import {
  ColumnDef,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { ExpandedState, ITableProps } from "@/types/components/ui/table";
import TableHeader from "./table-head/table-head";
import TableRow from "./table-row/table-row";
import "./table.scss";
import Pagination from "@/components/ui/Table/pagination/Pagination";
import { getClassNames } from "@/helpers/get-class-names";
import noData from "@/assets/images/no-table-data.svg";

const Table = <T,>({
  isLoading,
  data,
  columns,
  renderLoading,
  maxHeight,
  headerChildren,
  selectRowsHandler,
  hasRadio = false,
  setRadioSelect = () => {},
  selectedItem,
  hasCheckbox = false,
  selectedRows = [],
  hasPagination = true,
  handleContextMenu,
  idKey,
  totalPagesProp,
  pageChangeHanlder,
  setCurrentPage,
  currentPage,
  pageSize,
  setPageSize,
  appliedFilters,
  onFilterChange,
  onFilterSubmit,
  onFilterClear,
}: ITableProps<T>) => {
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const totalPages = totalPagesProp ?? 10;
  const defaultColumn: Partial<ColumnDef<T>> = {
    cell: (info) => {
      const v = info.getValue();
      // treat null/undefined/empty-string/empty-object as “no data”
      if (
        v == null ||
        (typeof v === "string" && v === "") ||
        (typeof v === "object" && !Array.isArray(v))
      ) {
        return "-";
      }
      return v as React.ReactNode;
    },
  };
  const table = useReactTable<T>({
    data: data,
    columns: columns as ColumnDef<T>[],
    defaultColumn,

    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getSubRows: (row: any) => row?.children,
    getRowCanExpand: (row: any) => !!row.original?.children,
    state: {
      expanded: expanded,
    },
    onExpandedChange: setExpanded,
  });
  const { rows } = table.getRowModel();
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => 40,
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
      <div className="not-exists-table">
        <img
          src={noData}
          alt={"NoDataAvailable"}
          className="not-exists-table__image"
        />
        <p className="not-exists">
          Görüntülenecek herhangi bir veri bulunmamaktadır.
        </p>
      </div>
    ),
    []
  );
  const actualCurrentPage = currentPage ?? 0;
  // 2) default `setCurrentPage` to a no-op function
  const actualSetCurrentPage = setCurrentPage ?? (() => {});

  // …
  const handlePageChange = (page: number) => {
    // use your defaulted values
    actualSetCurrentPage(page);
    if (pageChangeHanlder) {
      pageChangeHanlder(page);
      tableContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const ROW_HEIGHT = 40;
  const LOADING_ROWS = 8;
  return (
    <div
      className={getClassNames("table-wrapper", [
        [!headerChildren, "borderless"],
      ])}
    >
      {headerChildren}
      <div ref={tableContainerRef} className={`table-container`}>
        {/* {isLoading && (
          <div
            className="loading-overlay"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%) ",
              zIndex: "100",
            }}
          >
            {renderLoading?.()}
          </div>
        )} */}

        <table className="table-x">
          <TableHeader
            headerGroups={table.getHeaderGroups()}
            selectRowsHandler={selectRowsHandler}
            hasCheckbox={hasCheckbox}
            selectedRows={selectedRows}
            data={data}
            hasRadio={hasRadio}
            appliedFilters={appliedFilters}
            onFilterChange={onFilterChange}
            onFilterSubmit={onFilterSubmit}
            onFilterClear={onFilterClear}
          />
          <tbody
            className="table-body"
            style={{
              maxHeight: maxHeight,
              height:
                isLoading || data?.length === 0
                  ? `${ROW_HEIGHT * LOADING_ROWS}px`
                  : `${rowVirtualizer.getTotalSize()}px`,
              minHeight: isLoading ? "400px" : "",
            }}
          >
            {isLoading ? (
              <tr
                className="loading-overlay"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%) ",
                  zIndex: "100",
                }}
              >
                {renderLoading?.()}
              </tr>
            ) : null}
            {!isLoading && data?.length === 0 ? (
              <tr
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                  height: `${ROW_HEIGHT * LOADING_ROWS}px`,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <td style={{ height: "100%" }} colSpan={columns.length}>
                  {renderNotExist()}
                </td>
              </tr>
            ) : null}
            {!isLoading &&
              data?.length !== 0 &&
              rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const row = rows[virtualRow.index];

                return (
                  <React.Fragment key={row.index}>
                    <TableRow
                      key={virtualRow.index}
                      rowIndex={virtualRow.index}
                      data-testid={`row-${virtualRow.index}`}
                      onClick={() => {}}
                      columns={columns}
                      rowVirtualizer={rowVirtualizer}
                      virtualRow={virtualRow}
                      row={row}
                      selectRowsHandler={selectRowsHandler}
                      hasCheckbox={hasCheckbox}
                      selectedRows={selectedRows}
                      hasRadio={hasRadio}
                      setRadioSelect={setRadioSelect}
                      selectedItem={selectedItem}
                      handleContextMenu={handleContextMenu}
                      idKey={idKey}
                    />
                  </React.Fragment>
                );
              })}
          </tbody>
        </table>
      </div>
      {hasPagination ? (
        <Pagination
          currentPage={actualCurrentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          hasCount={true}
          setPageSize={setPageSize}
          pageSize={pageSize}
        />
      ) : null}
    </div>
  );
};

export default Table;
