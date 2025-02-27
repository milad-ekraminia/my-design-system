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
    event: React.MouseEvent<HTMLDivElement>,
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
  const isExpanded = row.getIsExpanded();
  const rowRef = useRef<HTMLTableRowElement>(null);

  useEffect(() => {
    if (rowRef.current) {
      rowVirtualizer.measureElement(rowRef.current);
    }
  }, [isExpanded, rowVirtualizer]);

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
  const hasChildren =
    Array.isArray(row.original.children) && row.original.children.length > 0;
  const isParentRow =
    Array.isArray(row.original.children) && row.original.children.length > 0;

  const isChildRow = row.depth > 0; // Depth 0 = standalone or parent
  const isStandalone = !hasChildren && !isChildRow;

  console.log("original", isParentRow);
  return (
    <tr
      ref={rowRef}
      data-index={rowIndex}
      className={`table-row ${isExpanded ? "expanded" : ""}`}
      id={`row${rowIndex}`}
      style={{
        transform: `translateY(${virtualRow.start}px)`,
        // Indent child rows
      }}
      onContextMenu={(event) =>
        handleContextMenu?.(event, Number(row?.original?.id))
      }
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          handleContextMenu?.(
            event as unknown as React.MouseEvent<HTMLDivElement>,
            Number(row?.original?.id)
          );
        }
      }}
      tabIndex={0}
      role="row"
    >
      <td className="table-row__container">
        {row.getVisibleCells().map((cell, cellIndex) => (
          <div
            key={cell.id}
            style={{
              width: cell.column.getSize(),
              paddingLeft:
                (isParentRow && cellIndex === 0) || isStandalone
                  ? "0px"
                  : "20px",
            }}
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
  );
};

const TableRow = React.memo(TableRowMemo);
export default TableRow;
