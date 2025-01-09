import React, { useEffect, useRef, useState } from "react";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { flexRender, Row } from "@tanstack/react-table";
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
  row: Row<T>;
  virtualRow: VirtualItem;
}

const TableRowMemo = <T,>({
  rowIndex,
  rowVirtualizer,
  row,
  virtualRow,
}: ITableRowProps<T>) => {
  const [isChecked, setIsChecked] = useState(false);
  const isOverflowing = (element: HTMLElement | null) => {
    return element ? element.scrollWidth > element.clientWidth : false;
  };

  const spanRefs = useRef<(HTMLDivElement | null)[]>([]);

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
      style={{
        display: "flex",
        position: "absolute",
        transform: `translateY(${virtualRow.start}px)`, //this should always be a `style` as it changes on scroll
        width: "100%",
      }}
    >
      <td
        className="table-row__container"
        style={{
          display: "flex",
        }}
      >
        <Checkbox checked={isChecked} onChange={handleCheckboxChange} />
        {row.getVisibleCells().map((cell, cellIndex) => {
          return (
            <div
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
            </div>
          );
        })}
      </td>
    </tr>
  );
};
const TableRow = React.memo(TableRowMemo);
export default TableRow;
