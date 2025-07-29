import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  clearTableFilters,
  FilterItem,
  removeTableFilter,
  setTableFilter,
} from "@/store/app/filter-slice";
import { RootState } from "@/store/app/store";

export const useTableFilters = (tableName: string) => {
  const dispatch = useDispatch();
  const refetchRef = useRef<() => void | undefined>(undefined);
  const setRefetchCallback = (cb: () => void) => {
    refetchRef.current = cb;
  };

  const filters: FilterItem[] =
    useSelector((state: RootState) => state.tableFilters.filters[tableName]) ||
    [];

    const setFilter = (key: string, filterType: string, value: any) => {
      const isEmpty =
        value === "" ||
        value == null ||
        (Array.isArray(value) && value.length === 0) || // <-- handle empty arrays here
        (typeof value === "object" &&
          !Array.isArray(value) && // exclude arrays from this check
          !value.start?.trim() &&
          !value.end?.trim());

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
    refetchRef.current?.();
  };

  const getFilterValue = (key: string) => {
    return filters.find((f) => f.key === key)?.value;
  };

  const removeFilterByKey = (key: string) => {
    console.log("🚀 ~ removeFilterByKey ~ key:", key)
    dispatch(removeTableFilter({ table: tableName, key }));
    refetchRef.current?.(); 
  };

  return {
    filters,
    setFilter,
    clearFilters,
    getFilterValue,
    removeFilterByKey,
    setRefetchCallback, // ✅ expose it
  };
};
