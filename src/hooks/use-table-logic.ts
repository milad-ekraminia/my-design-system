import { useEffect, useState } from "react";
import { FilterItem } from "@/store/app/filter-slice";
import { UseQueryResult } from "@tanstack/react-query";

type SortType = { field: string; direction: "Asc" | "Desc" };

type UseTableLogicProps<T> = {
  removeFilterByKey: (key: string) => void;
  onFilterClear: () => void;
  appliedFilters: FilterItem[];
  fetchHook: (
    page: number,
    pageSize: number,
    filters: FilterItem[],
    sort: SortType | null
  ) => UseQueryResult<
    {
      data: {
        items: T[];
        totalCount: number;
      };
      currentPage?: number;
      totalPages: number;
    },
    Error
  >;
  getRowId: (item: T) => number;
  dataFormat?: "main" | "responseList";
};

export const useTableLogic = <T>({
  removeFilterByKey,
  onFilterClear,
  appliedFilters,
  fetchHook,
  getRowId,
  dataFormat = "main",
}: UseTableLogicProps<T>) => {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [tempFilters, setTempFilters] = useState<FilterItem[]>([]);
  const [sort, setSort] = useState<SortType | null>(null);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading, isPending, refetch } = fetchHook(
    page,
    pageSize,
    appliedFilters,
    sort
  );
  console.log("🚀 ~ useTableLogic ~ data:", data)

  // Row selection logic
  const dataItems =
    dataFormat === "main"
      ? data?.data?.items
      : data?.responseList?.[0]?.data?.items;
  const toggleSelectRow = (id: number, isAll = false) => {

    if (isAll && dataItems) {
      const allIds = dataItems.map((item: any) => getRowId(item));
      const isAllSelected =
        selectedRows.length === allIds.length &&
        allIds.every((id: any) => selectedRows.includes(id));

      setSelectedRows(isAllSelected ? [] : allIds);
    } else {
      setSelectedRows((prev) =>
        prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
      );
    }
  };

  // Filtering logic
  const setFilter = (key: string, filterType: string, value: any) => {
    const isEmpty =
      value === "" ||
      value == null ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === "object" &&
        !Array.isArray(value) &&
        !value.start?.trim() &&
        !value.end?.trim());

    setTempFilters((prev) => {
      const filtered = prev.filter((f) => f.key !== key);
      return isEmpty ? filtered : [...filtered, { key, filterType, value }];
    });
  };

  const removeTempFilterByKey = (key: string) => {
    setTempFilters((prev) => prev.filter((f) => f.key !== key));
    removeFilterByKey(key);
  };

  const tableWholeFilterClear = () => {
    setTempFilters([]);
    onFilterClear();
  };

  useEffect(() => {
    const isEqual =
      JSON.stringify(tempFilters) === JSON.stringify(appliedFilters);
    if (!isEqual) {
      setTempFilters(appliedFilters);
    }
  }, []);
  useEffect(() => {
    setSelectedRows([]); // ✅ Clear selection when new data arrives
  }, [dataItems]);
  return {
    data,
    isLoading,
    isPending,
    refetch,
    selectedRows,
    setSelectedRows,
    toggleSelectRow,
    page,
    setPage,
    pageSize,
    setPageSize,
    tempFilters,
    setTempFilters,
    setFilter,
    removeTempFilterByKey,
    tableWholeFilterClear,
    sort,
    setSort,
  };
};
