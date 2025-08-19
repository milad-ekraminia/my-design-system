import React, { useCallback, useMemo, useRef, useState } from "react";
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

interface ITablePropsWithSorting<T> extends ITableProps<T> {
  currentSort?: { field: string; direction: "Asc" | "Desc" } | null;
  onSortChange?: (field: string, direction: "Asc" | "Desc") => void;
  columnOrder: any;
  setColumnOrder: any;
}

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
  removeFilterByKey,
  noDataPlaceHolder = "",
  currentSort,
  onSortChange,
  totalCount,
  setColumnOrder,
  columnOrder,
}: ITablePropsWithSorting<T>) => {
  console.log("🚀 ~ Table ~ columnOrder:", columnOrder)
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [columnSizing, setColumnSizing] = useState({});

  const totalPages = totalPagesProp ?? 1;
  const defaultColumn: Partial<ColumnDef<T>> = {
    cell: (info) => {
      const v = info.getValue();
      // treat null/undefined/empty-string/empty-object as "no data"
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
    data,
    columns: columns as ColumnDef<T>[],
    defaultColumn,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getSubRows: (row: any) => row?.children,
    getRowCanExpand: (row: any) => !!row.original?.children,
    state: {
      expanded: expanded,
      columnSizing,
      columnOrder,
    },
    onExpandedChange: setExpanded,
    columnResizeMode: "onChange", // or 'onEnd'
    enableColumnResizing: true,
    onColumnSizingChange: setColumnSizing,
    onColumnOrderChange: setColumnOrder, // ✅ allow reordering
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
    overscan: 4,
  });

  const renderNotExist = useCallback(
    () => (
      <div className="not-exists-table">
        {noDataPlaceHolder ? (
          noDataPlaceHolder
        ) : (
          <>
            {" "}
            <img
              src={noData}
              alt={"NoDataAvailable"}
              className="not-exists-table__image"
            />
            <p className="not-exists">Henüz gösterilecek bir veri yok. </p>{" "}
          </>
        )}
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

  const handlePerPageChange = (newPageSize: number) => {
    setPageSize?.(newPageSize);
  };

  const ROW_HEIGHT = 40;
  const LOADING_ROWS = 8;
  const memoizedColumns = useMemo(() => columns, [columns]);

  return (
    <div
      className={getClassNames("table-wrapper", [
        [!!headerChildren, "borderless"],
      ])}
    >
      {headerChildren}
      <div
        ref={tableContainerRef}
        className={`table-container`}
        style={{
          maxHeight: maxHeight,
          // overflowY: "auto",
          // overflowX: isLoading ? "hidden" : "auto",
        }}
      >
        {isLoading ? (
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
        ) : null}
        {!isLoading && data?.length === 0 ? (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%) ",
              zIndex: "10",
            }}
          >
            <div style={{ height: "100%", width: "100%" }}>
              {renderNotExist()}
            </div>
          </div>
        ) : null}
        <table className="table-x" style={{ width: "100%" }}>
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
            removeFilterByKey={removeFilterByKey}
            currentSort={currentSort}
            onSortChange={onSortChange}
            columnSizing={columnSizing}
            columnOrder={columnOrder}
            setColumnOrder={setColumnOrder}
          />
          <tbody
            className="table-body"
            style={{
              // maxHeight: maxHeight,
              height:
                isLoading || data?.length === 0
                  ? `${ROW_HEIGHT * LOADING_ROWS}px`
                  : `${rowVirtualizer.getTotalSize()}px`,
              // minHeight: isLoading ? "400px" : "",
            }}
          >
            {!isLoading &&
              data?.length !== 0 &&
              rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const row = rows[virtualRow.index];
                return (
                  <React.Fragment key={row.id ?? virtualRow.key}>
                    <TableRow
                      key={virtualRow.index}
                      rowIndex={virtualRow.index}
                      data-testid={`row-${virtualRow.index}`}
                      onClick={() => {}}
                      columns={memoizedColumns}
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
      {hasPagination && !isLoading && data?.length !== 0 ? (
        <Pagination
          currentPage={actualCurrentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          hasCount={true}
          setPageSize={handlePerPageChange}
          pageSize={pageSize}
          totalCount={totalCount}
        />
      ) : null}
    </div>
  );
};

export default Table;
