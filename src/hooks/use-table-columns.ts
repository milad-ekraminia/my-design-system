import { useState, useMemo } from "react";
import { useSelector } from "react-redux";

type Column = {
  accessorKey: string;
  [key: string]: any;
};

export const useTableColumns = ({
  tableName,
  allColumns,
}: {
  tableName: string;
  allColumns: Column[];
}) => {
  const defaultSelected = useMemo(
    () => allColumns.map((col) => col.accessorKey),
    [allColumns]
  );
  const defaultOrder = useMemo(
    () => allColumns.map((col) => col.accessorKey),
    [allColumns]
  );

  const {
    order: reduxOrder = defaultOrder,
    selected: reduxSelected = defaultSelected,
  } = useSelector((state: any) => state.columns?.[tableName] ?? {});

  const [selectedColumnKeys, setSelectedColumnKeys] =
    useState<string[]>(reduxSelected);
  const [columnOrder, setColumnOrder] = useState<string[]>(reduxOrder);

  const effectiveColumns = useMemo(() => {
    return columnOrder
      .filter((accessorKey) => selectedColumnKeys.includes(accessorKey))
      .map((accessorKey) =>
        allColumns.find((col) => col.accessorKey === accessorKey)
      )
      .filter(Boolean) as Column[];
  }, [columnOrder, selectedColumnKeys, allColumns]);

  return {
    selectedColumnKeys,
    setSelectedColumnKeys,
    columnOrder,
    setColumnOrder,
    effectiveColumns,
  };
};
