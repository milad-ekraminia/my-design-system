import React, { useEffect, useRef } from "react";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { ExpandedState, flexRender, Row } from "@tanstack/react-table";
import { ITableProps } from "@/types/components/ui/table";

interface ITableRowProps<T>
  extends Pick<
      ITableProps<T>,
      "columns" | "rowBgColor" | "openmasterdetail" | "hideFocusBg"
    >,
    React.HTMLProps<HTMLTableRowElement> {
  //   tableHookProps: ReturnType<typeof useTable<T>>;
  rowIndex: number;
  isFocused: boolean;
  classes?: { row?: string; hoverSection?: string; focused?: string };
  rowVirtualizer: Virtualizer<HTMLDivElement, Element>;
  virtualRow: VirtualItem;
  row: Row<T>;
  expanded?: ExpandedState;
}

const TableRow = <T,>({

  rowIndex,
  rowVirtualizer,
  row,
  ...props
}: ITableRowProps<T>) => {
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

  return (
    <tr
      {...props}
      data-index={rowIndex}
      className="relative flex  testClassName border-e border-dashed border-black/20 last:border-none  lg:border-none   flex-col gap-[5px] w-max flex-1 min-h-[45px] mx-2.5 my-[5px] px-5 py-[15px] rounded-lg lg:flex-row lg:w-full lg:items-center lg:m-0 lg:px-3.5 lg:py-[5px] lg:rounded-none"
      ref={(node) => rowVirtualizer.measureElement(node)}
      style={{ flexDirection: "column", alignItems: "flex-start", gap: "8px" }}
      id={`row${rowIndex}`}
    >
      <div className="w-full  flex border-e border-dashed border-black/20 last:border-none">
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
              className=" overflow-ellipsis whitespace-nowrap overflow-hidden  text-center flex items-center gap-[3px] justify-center"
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
