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
}: ITableProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const totalPages = 10;

  const table = useReactTable<T>({
    data: data,
    columns: columns as ColumnDef<T>[],
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getSubRows: (row) => row.children, // return the children array as sub-rows
    getRowCanExpand: (row) => !!row.original.children,
    state: {
      expanded: expanded, // must pass expanded state back to the table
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
      <div className=" no-data">
        <p>no element was found</p>
      </div>
    ),
    []
  );
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div
      className={getClassNames("table-wrapper", [
        [!headerChildren, "borderless"],
      ])}
    >
      {headerChildren}
      <div
        ref={tableContainerRef}
        className={`table-container`}
        // style={{ height: rows.length * 40 }}
      >
        <table className="table-x">
          <TableHeader
            headerGroups={table.getHeaderGroups()}
            selectRowsHandler={selectRowsHandler}
            hasCheckbox={hasCheckbox}
            selectedRows={selectedRows}
            data={data}
            hasRadio={hasRadio}
          />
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
                    />
                  </React.Fragment>
                );
              })}
          </tbody>
        </table>
      </div>
      {hasPagination ? (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          hasCount={true}
        />
      ) : null}
    </div>
  );
};

export default Table;
