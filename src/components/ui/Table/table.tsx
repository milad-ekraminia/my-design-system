import React, { useCallback, useRef, useState } from "react";
import {
  ColumnDef,
  ExpandedState,
  getCoreRowModel,
  getExpandedRowModel,
  Row,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { ITableProps } from "@/types/components/ui/table";
import TableHeader from "./table-head/tableHead";
import TableRow from "./table-row/TableRow";
import "./Table.scss";
import { Button } from "../button/Button";

const Table = <T,>({
  title,
  rowBgColor = "bg-white",
  isLoading,
  data,
  columns,
  classes,
  headerBgColor,
  headerTextColor,
  hideFocusBg,
  hideHeader,
  renderLoading,
  maxHeight,

  openmasterdetail = false,
}: ITableProps<T>) => {
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const table = useReactTable<T>({
    data: data,
    columns: columns as ColumnDef<T>[],

    getCoreRowModel: getCoreRowModel(),
    getRowCanExpand: () => openmasterdetail,
    getExpandedRowModel: getExpandedRowModel(),
    state: {
      expanded: expanded,
    },
    onExpandedChange: setExpanded,
  });

  const { rows } = table.getRowModel();
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => 40,
    getScrollElement: () => tableContainerRef.current,
    measureElement: (element) => element?.getBoundingClientRect().height,
    overscan: 5,
  });
  const renderNotExist = useCallback(
    () => (
      <div className="text-center no-data">
        <p>موردی یافت نشد</p>
      </div>
    ),
    [data?.length, isLoading, rowBgColor]
  );

  return (
    <div className="table-wrapper">
      <div className="table-wrapper__header">
        <span className="table-wrapper__header-title">{title}</span>
        <div className="table-wrapper__header-actions">
          <Button onClick={() => {}} variant="secondary">
            <span className="">Operasyonlar</span>
          </Button>
          <Button onClick={() => {}}>
            <span className="">Aktar</span>
          </Button>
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
          {!hideHeader && (
            <TableHeader
              className={classes?.header}
              backgroundColor={headerBgColor}
              color={headerTextColor}
              columns={columns}
              headerItemClassName={classes?.headerItem}
              headerGroups={table.getHeaderGroups()}
            />
          )}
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
                const isFocused = Boolean(!hideFocusBg || classes?.focusedRow);
                const row = rows[virtualRow.index] as Row<T>;

                return (
                  <React.Fragment key={row.id}>
                    <TableRow
                      key={virtualRow.index}
                      rowIndex={virtualRow.index}
                      data-testid={`row-${virtualRow.index}`}
                      onClick={() => {}}
                      isFocused={isFocused}
                      columns={columns}
                      classes={{
                        hoverSection: classes?.hoverSection,
                        focused: classes?.focusedRow,
                      }}
                      openmasterdetail={openmasterdetail}
                      className={classes?.rowContainer}
                      hideFocusBg={hideFocusBg}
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
