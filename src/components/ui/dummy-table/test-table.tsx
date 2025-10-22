import React, { JSX } from "react";
import {
  useReactTable,
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  getGroupedRowModel,
  getExpandedRowModel,
  GroupingState,
} from "@tanstack/react-table";

interface DataRow {
  [key: string]: any;
}

interface TableProps {
  data: DataRow[];
  columns: ColumnDef<DataRow>[];
}

export const TestTable: React.FC<TableProps> = ({ data, columns }) => {
  const [grouping, setGrouping] = React.useState<GroupingState>([]);

  const table = useReactTable({
    data,
    columns,
    state: { grouping },
    onGroupingChange: setGrouping,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  // Max depth
  const getMaxDepth = (cols: ColumnDef<DataRow>[]): number => {
    let max = 1;
    cols.forEach((col: any) => {
      if (col.columns) max = Math.max(max, 1 + getMaxDepth(col.columns));
    });
    return max;
  };
  const maxDepth = getMaxDepth(columns);

  //   // Build header rows
  //   const buildHeaders = (
  //     cols: ColumnDef<DataRow>[],
  //     level = 0,
  //     verticalParent?: boolean
  //   ): JSX.Element[] => {
  //     const trChildren: JSX.Element[] = cols.map((col) => {
  //       const hasChildren = col.columns && col.columns.length > 0;
  //       const isVertical = col.meta?.vertical || verticalParent;

  //       if (hasChildren && isVertical) {
  //         // Vertical parent with stacked child headers
  //         return (
  //           <th
  //             key={col.id || col.header?.toString()}
  //             rowSpan={1}
  //             colSpan={1}
  //             style={{ border: "1px solid #ccc", padding: 4 }}
  //           >
  //             <div
  //               style={{
  //                 display: "flex",
  //                 flexDirection: "column",
  //                 alignItems: "center",
  //               }}
  //             >
  //               <div style={{ fontWeight: "bold", marginBottom: 2 }}>
  //                 {flexRender(col.header, {})}
  //               </div>
  //               {col.columns.map((child: any) => (
  //                 <div
  //                   key={child.id || child.header?.toString()}
  //                   style={{
  //                     writingMode: "vertical-rl",
  //                     transform: "rotate(180deg)",
  //                     padding: "2px 0",
  //                     fontWeight: "500",
  //                   }}
  //                 >
  //                   {flexRender(child.header, {})}
  //                 </div>
  //               ))}
  //             </div>
  //           </th>
  //         );
  //       }

  //       if (hasChildren && !isVertical) {
  //         return (
  //           <th
  //             key={col.id || col.header?.toString()}
  //             colSpan={col.columns.length}
  //             rowSpan={1}
  //             style={{
  //               border: "1px solid #ccc",
  //               padding: 4,
  //               textAlign: "center",
  //             }}
  //           >
  //             {flexRender(col.header, {})}
  //           </th>
  //         );
  //       }

  //       // Leaf column
  //       const rowSpan = isVertical ? maxDepth : maxDepth - level;
  //       return (
  //         <th
  //           key={col.id || col.header?.toString()}
  //           rowSpan={rowSpan}
  //           style={{
  //             border: "1px solid #ccc",
  //             padding: 4,
  //             textAlign: "center",
  //             writingMode: isVertical ? "vertical-rl" : "horizontal-tb",
  //             transform: isVertical ? "rotate(180deg)" : "none",
  //           }}
  //         >
  //           {flexRender(col.header, {})}
  //         </th>
  //       );
  //     });

  //     const headers: JSX.Element[] = [<tr key={level}>{trChildren}</tr>];

  //     // Next level horizontal children
  //     const nextLevelCols: ColumnDef<DataRow>[] = [];
  //     cols.forEach((col) => {
  //       if (col.columns && !col.meta?.vertical)
  //         nextLevelCols.push(...col.columns);
  //     });
  //     if (nextLevelCols.length > 0)
  //       headers.push(...buildHeaders(nextLevelCols, level + 1));

  //     return headers;
  //   };
  // const countLeafCols = (col: ColumnDef<DataRow>): number => {
  const countLeafCols = (col: any): number => {
    if (!col.columns || col.columns.length === 0) return 1;
    return col.columns.reduce((sum:any, c:any) => sum + countLeafCols(c), 0);
  };

  // Build header rows (fixed so vertical parent rotates label but children render in next rows)
  const buildHeaders = (
    cols: ColumnDef<DataRow>[],
    level = 0
  ): JSX.Element[] => {
    const trChildren: JSX.Element[] = cols.map((col: any) => {
      const hasChildren = !!(col.columns && col.columns.length > 0);
      const leafCount = hasChildren ? countLeafCols(col) : 1;

      // If column has children, it spans the number of leaf descendant columns.
      // If meta.vertical is set on the parent, just rotate the label (writing-mode),
      // do NOT collapse/stack child headers inside this same th.
      if (hasChildren) {
        return (
          <th
            key={col.id || col.header?.toString()}
            colSpan={leafCount}
            rowSpan={1}
            style={{
              border: "1px solid #ccc",
              padding: 4,
              textAlign: "center",
              writingMode: col.meta?.vertical ? "vertical-rl" : "horizontal-tb",
              transform: col.meta?.vertical ? "rotate(180deg)" : "none",
              verticalAlign: "middle",
            }}
          >
            {flexRender(col.header, {})}
          </th>
        );
      }

      // Leaf column: span remaining rows so table headers align.
      const rowSpan = maxDepth - level;
      const isVertical = !!col.meta?.vertical;
      return (
        <th
          key={col.id || col.header?.toString()}
          rowSpan={rowSpan}
          style={{
            border: "1px solid #ccc",
            padding: 4,
            textAlign: "center",
            writingMode: isVertical ? "vertical-rl" : "horizontal-tb",
            transform: isVertical ? "rotate(180deg)" : "none",
            verticalAlign: "middle",
          }}
        >
          {flexRender(col.header, {})}
        </th>
      );
    });

    const headers: JSX.Element[] = [<tr key={level}>{trChildren}</tr>];

    // collect children for next level (only from non-vertical parents we still include them,
    // but children are always rendered in subsequent rows regardless)
    const nextLevelCols: ColumnDef<DataRow>[] = [];
    cols.forEach((col: any) => {
      if (col.columns && col.columns.length > 0)
        nextLevelCols.push(...col.columns);
    });

    if (nextLevelCols.length > 0)
      headers.push(...buildHeaders(nextLevelCols, level + 1));

    return headers;
  };

  // Build table rows
  const buildRows = () => {
    return table.getRowModel().rows.map((row) => (
      <tr key={row.id}>
        {row.getVisibleCells().map((cell: any) => {
          const isVertical = cell.column.columnDef.meta?.vertical;
          return (
            <td
              key={cell.id}
              style={{
                border: "1px solid #ccc",
                padding: 4,
                textAlign: "center",
                writingMode: isVertical ? "vertical-rl" : "horizontal-tb",
                transform: isVertical ? "rotate(180deg)" : "none",
                whiteSpace: "nowrap",
              }}
            >
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </td>
          );
        })}
      </tr>
    ));
  };

  return (
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>{buildHeaders(columns)}</thead>
      <tbody>{buildRows()}</tbody>
    </table>
  );
};
