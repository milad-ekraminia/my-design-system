/* eslint-disable comma-spacing */
import React from "react";
import { ColumnDef, flexRender, HeaderGroup } from "@tanstack/react-table";

interface IHeaderProps<T> {
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  columns?: ColumnDef<T>[];
  backgroundColor?: string;
  color?: string;
  //   tableHookProps: ReturnType<typeof useTable<T>>;
  headerItemClassName?: string;
  headerGroups: HeaderGroup<T>[];
}

const TableHeader = <T,>({
  onClick,
  headerGroups,
  backgroundColor,
  color,
}: IHeaderProps<T>) => {
  return (
    <thead
      className="bg-[#256cc4] text-white flex flex-col gap-[5px] text-[length:var(--font-size-md)] px-[15px] py-[29px] rounded-[0_12px_12px_0] lg:flex-row lg:min-h-[49px] lg:px-3.5 lg:py-[5px] lg:rounded-[20px_20px_0_0]"
      onClick={onClick}
      data-testid="header"
      style={{
        backgroundColor: backgroundColor,
        color: color,
      }}
    >
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className="w-full flex justify-between">
          {headerGroup.headers.map((header) => {
            return (
              <th
                key={header.id}
                colSpan={header.colSpan}
                style={{ width: header.getSize() }}
              >
                {header.isPlaceholder ? null : (
                  <div>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </div>
                )}
              </th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
};

export default TableHeader;
