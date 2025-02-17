import React, { useEffect, useRef } from "react";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { flexRender, Row } from "@tanstack/react-table";
import { ITableProps } from "@/types/components/ui/table";
import { Checkbox } from "@/components/ui/input/check-box/check-box";

interface ITableRowProps<T>
  extends Pick<ITableProps<T>, "columns">, // only pick keys that exist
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
}: ITableRowProps<T>) => {
  const isOverflowing = (element: HTMLElement | null) => {
    return element ? element.scrollWidth > element.clientWidth : false;
  };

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

  return (
    <tr
      data-index={rowIndex}
      className={`table-row `}
      ref={(node) => rowVirtualizer.measureElement(node)}
      id={`row${rowIndex}`}
      style={{
        transform: `translateY(${virtualRow.start}px)`,
      }}
    >
      <td className="table-row__container">
        {row.getVisibleCells().map((cell, cellIndex) => {
          return (
            <button
              onClick={row.getToggleExpandedHandler()}
              key={cell.id}
              style={{
                width: cell?.column.getSize(),
              }}
              ref={(el) => {
                spanRefs.current[cellIndex] = el;
              }}
              className="table-row__container-cell"
            >
              {hasCheckbox && cellIndex == 0 ? (
                <Checkbox
                  checked={isChecked}
                  onChange={() => {
                    if (selectRowsHandler) {
                      selectRowsHandler(Number(row?.original?.id));
                    }
                  }}
                />
              ) : null}
              {hasRadio && cellIndex == 0 ? (
                <input
                  type="radio"
                  checked={selectedItem == row?.original?.id}
                  onChange={() => {
                    setRadioSelect(row?.original?.id);
                  }}
                />
              ) : null}
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </button>
          );
        })}
      </td>
    </tr>
  );
};
const TableRow = React.memo(TableRowMemo);
export default TableRow;
