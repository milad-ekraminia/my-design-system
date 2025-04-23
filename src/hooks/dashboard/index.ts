import { fetchActiveNotificationCount, fetchActivePlannedOutage, fetchActiveUnplannedOutage, fetchEnergizedOutage } from "@/services/dashboard/cards";
import { fetchNotificationSourceRate } from "@/services/dashboard/notificationSourceRate";
import { CardParams } from "@/types/services/cards";
import { useQueries, useQuery } from "@tanstack/react-query";

export const useActiveUnplannedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActiveUnplannedOutage", params], // cache will vary by param
    queryFn: () => fetchActiveUnplannedOutage(params),
    staleTime: 1000 * 15, // 15 seconds
  });
};

export const useActivePlannedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActivePlannedOutage", params], // cache will vary by param
    queryFn: () => fetchActivePlannedOutage(params),
    staleTime: 1000 * 15, // 15 seconds
  });
};

export const useActiveNotificationCount = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActiveNotificationCount", params], // cache will vary by param
    queryFn: () => fetchActiveNotificationCount(params),
    staleTime: 1000 * 15, // 15 seconds
  });
};

export const useEnergizedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["EnergizedOutage", params], // cache will vary by param
    queryFn: () => fetchEnergizedOutage(params),
    staleTime: 1000 * 15, // 15 seconds
  });
};

export const useDashboardCards = (params: CardParams) => {
  return {
    activeNotificationCount: {
      data: useActiveNotificationCount(params).data,
      isLoading: useActiveNotificationCount(params).isLoading,
      error: useActiveNotificationCount(params).error,
    },
    activePlannedOutage: {
      data: useActivePlannedOutage(params).data,
      isLoading: useActivePlannedOutage(params).isLoading,
      error: useActivePlannedOutage(params).error,
    },
    activeUnplannedOutage: {
      data: useActiveUnplannedOutage(params).data,
      isLoading: useActiveUnplannedOutage(params).isLoading,
      error: useActiveUnplannedOutage(params).error,
    },
    energizedOutage: {
      data: useEnergizedOutage(params).data,
      isLoading: useEnergizedOutage(params).isLoading,
      error: useEnergizedOutage(params).error,
    }
  };
};

export const useAsideChartApi = (params: CardParams) => {
  const results = useQueries({
    queries: [
      {
        queryKey: ["NotificationSourceRate", params],
        queryFn: () => fetchNotificationSourceRate(params),
        retry: false,
      },
      // {
      //   queryKey: ["get-device-model-lookup", ids],
      //   queryFn: () => getDeviceModelLookupApi({ ids }),
      //   retry: false,
      //   enabled: !!ids?.length,
      // },
    ],
  });

  const [getNotificationSourceRateResponse] = results;

  return {
    getNotificationSourceRateResponse
  }

};