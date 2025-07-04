import { useDispatch, useSelector } from "react-redux";

import { TableFilter } from "@/types/table-filter";
import { clearTableFilters, removeTableFilter, setTableFilter } from "@/store/app/filter-slice";
import { RootState } from "@/store/app/store";

export const useTableFilters = (tableName: string, refetch?: () => void) => {
  const dispatch = useDispatch();

  const filters: TableFilter[] =
    useSelector((state: RootState) => state.tableFilters.filters[tableName]) ||
    [];

  const setFilter = (key: string, filterType: string, value: any) => {
    const isEmpty =
      value === "" ||
      value == null ||
      (typeof value === "object" && !value.start?.trim() && !value.end?.trim());

    if (isEmpty) {
      dispatch(removeTableFilter({ table: tableName, key }));
    } else {
      dispatch(
        setTableFilter({
          table: tableName,
          filter: { key, filterType, value },
        })
      );
    }
  };

  const clearFilters = () => {
    dispatch(clearTableFilters(tableName));
    refetch?.(); // ✅ Trigger refetch if provided
  };

  const getFilterValue = (key: string) => {
    return filters.find((f) => f.key === key)?.value;
  };

  const removeFilterByKey = (key: string) => {
    dispatch(removeTableFilter({ table: tableName, key }));
    refetch?.(); // ✅ Trigger refetch if provided
  };
  return {
    filters,
    setFilter,
     clearFilters,
    getFilterValue,
    removeFilterByKey,
  };
};
