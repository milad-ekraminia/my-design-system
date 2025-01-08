import React, { useEffect, useRef, useState } from "react";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { ExpandedState, flexRender, Row } from "@tanstack/react-table";
import { ITableProps } from "@/types/components/ui/table";
import { Checkbox } from "../../check-box/Checkbox";

interface ITableRowProps<T>
  extends Pick<
      ITableProps<T>,
      "columns" | "rowBgColor" | "openmasterdetail" | "hideFocusBg"
    >,
    React.HTMLProps<HTMLTableRowElement> {
  rowIndex: number;
  rowVirtualizer: Virtualizer<HTMLDivElement, Element>;
  virtualRow: VirtualItem;
  row: Row<T>;
  expanded?: ExpandedState;
}

const TableRow = <T,>({ rowIndex, rowVirtualizer, row }: ITableRowProps<T>) => {
  const [isChecked, setIsChecked] = useState(false);
  const isOverflowing = (element: HTMLElement | null) => {
    return element ? element.scrollWidth > element.clientWidth : false;
  };

  const spanRefs = useRef<(HTMLTableCellElement | null)[]>([]);

  useEffect(() => {
    spanRefs.current.forEach((span) => {
      if (isOverflowing(span)) {
        span?.setAttribute("title", span?.textContent ?? "");
      } else {
        span?.removeAttribute("title");
      }
    });
  }, [rowIndex]);

  const handleCheckboxChange = (checked: boolean) => {
    setIsChecked(checked);
  };
  return (
    <tr
      data-index={rowIndex}
      className={`table-row `}
      ref={(node) => rowVirtualizer.measureElement(node)}
      id={`row${rowIndex}`}
    >
      <div className="table-row__container">
        <Checkbox checked={isChecked} onChange={handleCheckboxChange} />
        {row.getVisibleCells().map((cell, cellIndex) => {
          return (
            <td
              onClick={row.getToggleExpandedHandler()}
              key={cell.id}
              style={{
                display: "flex",
                width: cell?.column.getSize(),
              }}
              ref={(el) => {
                spanRefs.current[cellIndex] = el;
              }}
              className="table-row__cell"
            >
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </td>
          );
        })}
      </div>
    </tr>
  );
};

export default TableRow;
