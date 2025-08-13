import { STALE_TIMES } from "@/helpers/data/query";
import {
  fetchActivePlannedOutage,
  fetchActiveUnplannedOutage,
  fetchEnergizedOutage,
} from "@/services/outages/cards";
import { fetchOutageGrid } from "@/services/outages/outageGrid";
import {
  PostOutagesCancellation,
  PostPlannedAwaitingOutagesCancellation,
} from "@/services/outages/outagesCancellation";
import { PostPlannedOutageConfirm } from "@/services/outages/planned-outage";
import { CardParams } from "@/types/services/cards";
import { TableFilter } from "@/types/table-filter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useOutages = (
  page: number = 0,
  pageSize = 10,
  appliedFilters: TableFilter[] = [],
  sorting?: { field: string; direction: "Asc" | "Desc" } | null
) => {
  return useQuery({
    queryKey: ["outages", page, pageSize, appliedFilters, sorting],
    queryFn: () =>
      fetchOutageGrid({
        page: page + 1,
        pageSize,
        appliedFilters,
        sorting,
      }),
    staleTime: STALE_TIMES.MEDIUM,
  });
};

export const useDeleteOutage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostOutagesCancellation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outages"] });
    },
  });
};
export const useDeleteAwaitingPlannedOutage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostPlannedAwaitingOutagesCancellation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outages"] });
    },
  });
};
export const usePlannedOutageConfirm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostPlannedOutageConfirm,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outages"] });
    },
  });
};

export const useActiveUnplannedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActiveUnplannedOutage", params], // cache will vary by param
    queryFn: () => fetchActiveUnplannedOutage(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useFetchActivePlannedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActivePlannedOutage", params], // cache will vary by param
    queryFn: () => fetchActivePlannedOutage(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useFetchEnergizedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["EnergizedOutage", params], // cache will vary by param
    queryFn: () => fetchEnergizedOutage(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useOutageCards = (params: CardParams) => {
  return {
    activeUnplannedOutage: {
      data: useActiveUnplannedOutage(params).data,
      isLoading: useActiveUnplannedOutage(params).isLoading,
      error: useActiveUnplannedOutage(params).error,
    },
    activePlannedOutage: {
      data: useFetchActivePlannedOutage(params).data,
      isLoading: useFetchActivePlannedOutage(params).isLoading,
      error: useFetchActivePlannedOutage(params).error,
    },
    energizedOutage: {
      data: useFetchEnergizedOutage(params).data,
      isLoading: useFetchEnergizedOutage(params).isLoading,
      error: useFetchEnergizedOutage(params).error,
    },
  };
};
