import { STALE_TIMES } from "@/helpers/data/query";
import {
  fetchActiveUnplannedOutage,
  fetchArchiveOutageCount,
  fetchEnergizedOutage,
  fetchSmsInterruptions,
} from "@/services/outages/unplanned-outage/cards";
import { CardParams } from "@/types/services/cards";
import { TableFilter } from "@/types/table-filter";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";

export const useActiveUnplannedOutage = (params: CardParams) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["outages"] ?? false
  );
  return useQuery({
    queryKey: ["activeUnplannedOutage", params], // cache will vary by param
    queryFn: () => fetchActiveUnplannedOutage(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds // 15 seconds
    refetchInterval: refreshInterval,
  });
};

export const useFetchEnergizedOutage = (params: CardParams) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["outages"] ?? false
  );
  return useQuery({
    queryKey: ["energizedOutage", params], // cache will vary by param
    queryFn: () => fetchEnergizedOutage(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds // 15 seconds
    refetchInterval: refreshInterval,
  });
};
export const useFetchArchiveOutageCount = (params: CardParams) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["outages"] ?? false
  );
  return useQuery({
    queryKey: ["archiveOutageCount", params], // cache will vary by param
    queryFn: () => fetchArchiveOutageCount(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds // 15 seconds
    refetchInterval: refreshInterval,
  });
};
export const useFetchSmsInterruptioons = (
  page: number = 0,
  pageSize = 20,
  appliedFilters: TableFilter[] = [],
  sorting?: { field: string; direction: "Asc" | "Desc" } | null,
) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["outages"] ?? false
  );
  return useQuery({
    queryKey: ["smsInterruptions", page, pageSize, appliedFilters, sorting], // cache will vary by param
    queryFn: () =>
      fetchSmsInterruptions({
        page: page + 1,
        pageSize,
        appliedFilters,
        sorting,
      }),
    staleTime: STALE_TIMES.SHORT, // 15 seconds // 15 seconds
    refetchInterval: refreshInterval,
  });
};
export const useUnplannedOutageCards = (params: CardParams) => {
  return {
    activeUnplannedOutage: {
      data: useActiveUnplannedOutage(params).data,
      isLoading: useActiveUnplannedOutage(params).isLoading,
      error: useActiveUnplannedOutage(params).error,
    },
    energizedOutage: {
      data: useFetchEnergizedOutage(params).data,
      isLoading: useFetchEnergizedOutage(params).isLoading,
      error: useFetchEnergizedOutage(params).error,
    },
    archiveOutageCount: {
      data: useFetchArchiveOutageCount(params).data,
      isLoading: useFetchArchiveOutageCount(params).isLoading,
      error: useFetchArchiveOutageCount(params).error,
    },
  };
};
