import { STALE_TIMES } from "@/helpers/data/query";

import { fetchOutageGrid } from "@/services/outages/outage-grid";
import {
  PostOutagesCancellation,
  PostPlannedAwaitingOutagesCancellation,
} from "@/services/outages/post-outage-cancellation";
import { PostPlannedOutageConfirm } from "@/services/outages/planned-outage-grid";
import { TableFilter } from "@/types/table-filter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";

export const useOutages = (
  page: number = 0,
  pageSize = 20,
  appliedFilters: TableFilter[] = [],
  sorting?: { field: string; direction: "Asc" | "Desc" } | null,
  enabledFetch:boolean = true
) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["unplannedOutage"] ?? false
  );

  return useQuery({
    queryKey: ["outages", page, pageSize, appliedFilters, sorting],
    queryFn: async () => {
      const response = await fetchOutageGrid({
        page: page + 1,
        pageSize,
        appliedFilters,
        sorting,
      });

      const items = response?.data?.items;
      const totalCount = response?.data?.totalCount;
      return {
        data: { items, totalCount },
        currentPage: page,
        totalPages: response?.totalPages,
      };
    },
    staleTime: STALE_TIMES.MEDIUM,
    refetchInterval: refreshInterval,
    enabled: enabledFetch,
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
