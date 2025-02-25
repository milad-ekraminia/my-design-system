import React, { useEffect, useRef } from "react";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { flexRender, Row } from "@tanstack/react-table";
import { ITableProps } from "@/types/components/ui/table";
import { Checkbox } from "@/components/ui/input/check-box/check-box";
import { ChevronRightSvg } from "@/assets/icons/chevron-right-svg";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";

interface ITableRowProps<T>
  extends Pick<ITableProps<T>, "columns">,
    React.HTMLProps<HTMLTableRowElement> {
  rowIndex: number;
  rowVirtualizer: Virtualizer<HTMLDivElement, Element>;
  row: Row<T>;
  virtualRow: VirtualItem;
  selectRowsHandler?: (id: number, isAll?: boolean) => void;
  hasCheckbox: boolean;
  selectedRows: number[];
  hasRadio?: boolean;
  selectedItem?: number;
  setRadioSelect?: (id: number) => void;
  handleContextMenu?: (
    event: React.MouseEvent<HTMLDivElement>, // Accepts both row and div elements
    rowId?: number
  ) => void;
}

const TableRowMemo = <T,>({
  rowIndex,
  rowVirtualizer,
  row,
  virtualRow,
  hasCheckbox,
  selectRowsHandler,
  selectedRows = [],
  hasRadio = false,
  setRadioSelect = () => {},
  selectedItem,
  handleContextMenu,
}: ITableRowProps<T>) => {
  // Use react‑table's expansion state.
  const isExpanded = row.getIsExpanded();
  // Ref to the parent row element for re-measuring.
  const rowRef = useRef<HTMLTableRowElement>(null);

  useEffect(() => {
    if (rowRef.current) {
      rowVirtualizer.measureElement(rowRef.current);
    }
  }, [isExpanded, rowVirtualizer]);

  // Utility: set title if content overflows.
  const isOverflowing = (element: HTMLElement | null) =>
    element ? element.scrollWidth > element.clientWidth : false;
  const spanRefs = useRef<(HTMLDivElement | HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    spanRefs.current.forEach((span) => {
      if (isOverflowing(span)) {
        span?.setAttribute("title", span?.textContent ?? "");
      } else {
        span?.removeAttribute("title");
      }
    });
  }, [rowIndex]);

  const isChecked = selectedRows.includes(Number(row?.original?.id));
  // Check if the row has children defined.
  const hasChildren =
    Array.isArray(row.original.children) && row.original.children.length > 0;

  return (
    <>
      {/* Parent Row */}
      <tr
        ref={rowRef}
        data-index={rowIndex}
        className={`table-row ${isExpanded ? "expanded" : ""}`}
        id={`row${rowIndex}`}
        style={{
          transform: `translateY(${virtualRow.start}px)`,
        }}
        onContextMenu={(event) =>
          handleContextMenu?.(event, Number(row?.original?.id))
        } // Pass row id on right-click
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            handleContextMenu?.(
              event as unknown as React.MouseEvent<HTMLDivElement>,
              Number(row?.original?.id)
            );
          }
        }} // Keyboard support
        tabIndex={0} // Makes row focusable
        role="row" // Improves accessibility
      >
        <td className="table-row__container">
          {/* Expand/collapse icon for rows with children */}

          {/* Render each cell in the parent row */}
          {row.getVisibleCells().map((cell, cellIndex) => (
            <div
              key={cell.id}
              style={{ width: cell.column.getSize() }}
              ref={(el) => {
                spanRefs.current[cellIndex] = el;
              }}
              className="table-row__container-cell"
            >
              {hasCheckbox && cellIndex === 0 ? (
                <Checkbox
                  checked={isChecked}
                  onChange={() => {
                    if (selectRowsHandler) {
                      selectRowsHandler(Number(row?.original?.id));
                    }
                  }}
                />
              ) : null}
              {hasChildren && cellIndex === 0 ? (
                <button
                  className="expand-icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    row.getToggleExpandedHandler()?.(e);
                  }}
                >
                  {isExpanded ? <ChevronDownSvg /> : <ChevronRightSvg />}
                </button>
              ) : null}
              {hasRadio && cellIndex === 0 ? (
                <input
                  type="radio"
                  checked={selectedItem === row?.original?.id}
                  onChange={() => {
                    setRadioSelect(row?.original?.id);
                  }}
                />
              ) : null}
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </div>
          ))}
        </td>
      </tr>
    </>
  );
};

const TableRow = React.memo(TableRowMemo);
export default TableRow;
