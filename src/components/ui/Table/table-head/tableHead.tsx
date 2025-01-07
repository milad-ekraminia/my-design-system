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
      className="table-head"
      onClick={onClick}
      data-testid="header"
      style={{
        backgroundColor: backgroundColor,
        color: color,
      }}
    >
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className="table-head__row">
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
