import { STALE_TIMES } from "@/helpers/data/query";
import { fetchPlannedStatusCount } from "@/services/planned-outage/cards";
import { fetchOutageApprovedGrid } from "@/services/planned-outage/planned-approved-grid";
import { fetchOutageAwaitingGrid } from "@/services/planned-outage/planned-awaiting-grid";
import { TableFilter } from "@/types/table-filter";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";

export const usePlannedStatusCountOne = ({ status }: { status: number }) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["plannedOutage"] ?? false
  );
  return useQuery({
    queryKey: ["ActiveUnplannedOutage", status], // cache will vary by param
    queryFn: () => fetchPlannedStatusCount({ status }),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
    refetchInterval: refreshInterval,
  });
};

export const usePlannedStatusCountTwo = ({ status }: { status: number }) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["plannedOutage"] ?? false
  );
  return useQuery({
    queryKey: ["ActivePlannedOutage", status], // cache will vary by param
    queryFn: () => fetchPlannedStatusCount({ status }),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
    refetchInterval: refreshInterval,
  });
};

export const usePlannedStatusCountOneThree = ({
  status,
}: {
  status: number;
}) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["plannedOutage"] ?? false
  );
  return useQuery({
    queryKey: ["EnergizedOutage", status], // cache will vary by param
    queryFn: () => fetchPlannedStatusCount({ status }),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
    refetchInterval: refreshInterval,
  });
};

export const usePlannedOutageCards = ({ status }: { status: number[] }) => {
  return {
    activeUnplannedOutage: {
      data: usePlannedStatusCountOne({ status: status[0] }).data,
      isLoading: usePlannedStatusCountOne({ status: status[0] }).isLoading,
      error: usePlannedStatusCountOne({ status: status[0] }).error,
    },
    activePlannedOutage: {
      data: usePlannedStatusCountTwo({ status: status[1] }).data,
      isLoading: usePlannedStatusCountTwo({ status: status[1] }).isLoading,
      error: usePlannedStatusCountTwo({ status: status[1] }).error,
    },
    energizedOutage: {
      data: usePlannedStatusCountOneThree({ status: status[2] }).data,
      isLoading: usePlannedStatusCountOneThree({ status: status[2] }).isLoading,
      error: usePlannedStatusCountOneThree({ status: status[2] }).error,
    },
  };
};

export const usePlannedAwaitingOutages = (
  page: number = 0,
  pageSize = 10,
  appliedFilters: TableFilter[] = []
) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["plannedOutage"] ?? false
  );
  return useQuery({
    queryKey: ["awaitingPlannedoutages", page, pageSize, appliedFilters],

    queryFn: () =>
      fetchOutageAwaitingGrid({ page: page + 1, pageSize, appliedFilters }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
    refetchInterval: refreshInterval,
  });
};
export const usePlannedApprovedOutages = (
  page: number = 0,
  pageSize = 10,
  appliedFilters: TableFilter[] = []
) => {
  const refreshInterval = useSelector(
    (state: any) => state.refresh["plannedOutage"] ?? false
  );
  return useQuery({
    queryKey: ["approvedPlannedoutages", page, pageSize, appliedFilters],

    queryFn: () =>
      fetchOutageApprovedGrid({ page: page + 1, pageSize, appliedFilters }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
    refetchInterval: refreshInterval,
  });
};
