import { STALE_TIMES } from "@/helpers/data/query";
import {
  fetchActiveNotificationCount,
  fetchActivePlannedOutage,
  fetchActiveUnplannedOutage,
  fetchEnergizedOutage,
} from "@/services/dashboard/cards";
import {
  fetchNotificationByCity,
  fetchNotificationSourceSystemCount,
  fetchPlumbedNotificationRate,
} from "@/services/dashboard/notifications-tab";
import {
  fetchCountByHourWithCity,
  fetchNotificationSourceRate,
} from "@/services/dashboard/fetch-notification-source-rate";
import { fetchNumberOfOutagesCityAndDistrict } from "@/services/dashboard/fetch-number-of-outages-city-and-district";
import {
  fetchNumberOfInterruptionsByDay,
  fetchOutageByCityWithHour,
} from "@/services/dashboard/outages-tab";
import { fetchPlannedAndUnplannedOutageRate } from "@/services/dashboard/fetch-planned-and-unplanned-outage-rate";
import { fetchSubscriberWithoutEnergyCount } from "@/services/dashboard/fetch-subscriber-without-energy-count";
import { CardParams } from "@/types/services/cards";
import { numberOfInterruptionsByDayParams } from "@/types/services/chart.type";
import { useQueries, useQuery } from "@tanstack/react-query";

export const useActiveUnplannedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActiveUnplannedOutage", params], // cache will vary by param
    queryFn: () => fetchActiveUnplannedOutage(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useActivePlannedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActivePlannedOutage", params], // cache will vary by param
    queryFn: () => fetchActivePlannedOutage(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useActiveNotificationCount = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActiveNotificationCount", params], // cache will vary by param
    queryFn: () => fetchActiveNotificationCount(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useEnergizedOutage = (params: CardParams) => {
  return useQuery({
    queryKey: ["EnergizedOutage", params], // cache will vary by param
    queryFn: () => fetchEnergizedOutage(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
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
    },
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
      {
        queryKey: ["CountByHourWithCity"],
        queryFn: fetchCountByHourWithCity,
        retry: false,
      },
    ],
  });

  const [getNotificationSourceRate, getCountByHourWithCity] = results;

  return {
    getNotificationSourceRate,
    getCountByHourWithCity,
  };
};

export const usePlannedAndUnplannedOutageRate = (params: CardParams) => {
  return useQuery({
    queryKey: ["PlannedAndUnplannedOutageRate", params], // cache will vary by param
    queryFn: () => fetchPlannedAndUnplannedOutageRate(params),
        staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const usePlumbedNotificationRate = () => {
  return useQuery({
    queryKey: ["PlumbedNotificationRate"],
    queryFn: () => fetchPlumbedNotificationRate(),
        staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useNumberOfOutagesCityAndDistrict = (params: CardParams) => {
  return useQuery({
    queryKey: ["NumberOfOutagesCityAndDistrict", params], // cache will vary by param
    queryFn: () => fetchNumberOfOutagesCityAndDistrict(params),
        staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useSubscriberWithoutEnergyCount = () => {
  return useQuery({
    queryKey: ["SubscriberWithoutEnergyCount"], // cache will vary by param
    queryFn: fetchSubscriberWithoutEnergyCount,
        staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useNumberOfInterruptionsByDay = (
  params: numberOfInterruptionsByDayParams
) => {
  return useQuery({
    queryKey: ["NumberOfInterruptionsByDay", params], // cache will vary by param
    queryFn: () => fetchNumberOfInterruptionsByDay(params),
        staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useNotificationSourceSystemCount = () => {
  return useQuery({
    queryKey: ["NotificationSourceSystemCount"], // cache will vary by param
    queryFn: fetchNotificationSourceSystemCount,
        staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useNotificationByCity = (
  params: numberOfInterruptionsByDayParams
) => {
  return useQuery({
    queryKey: ["NotificationByCity", params], // cache will vary by param
    queryFn: () =>
      fetchNotificationByCity({
        dataParams: {
          start: params.start,
          end: params.end,
        },
      }),
        staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useGetOutageByCityWithHourGroup = () => {
  return useQuery({
    queryKey: ["GetOutageByCityWithHourGroup"], // cache will vary by param
    queryFn: fetchOutageByCityWithHour,
        staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};
