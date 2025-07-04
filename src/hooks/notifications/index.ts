import { fetchActiveNotificationCount } from "@/services/dashboard/cards";
import {
  fetchAssignToInterruption,
  PostAssignToInterruptiopn,
} from "@/services/notifications/assignToInterruption";
import {
  fetchCancelNotificationCount,
  fetchOutagesAssignedNotificationCount,
} from "@/services/notifications/cards";
import { PostCreateUnplannedOutage } from "@/services/notifications/createUnplannedOutage";
import { PostNotificationCancellation } from "@/services/notifications/notificationCancellation";
import { fetchNotificationGrid } from "@/services/notifications/notificationGrid";
import {
  fetchSeperateInterruption,
  PostSeperateInterruption,
} from "@/services/notifications/seperateInterruption";
import { fetchStationWithAddress } from "@/services/notifications/stationWithAddres";
import { CardParams } from "@/types/services/cards";
import { TableFilter } from "@/types/table-filter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useActiveNotificationCount = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActiveNotificationCount", params], // cache will vary by param
    queryFn: () => fetchActiveNotificationCount(params),
    staleTime: 1000 * 15, // 15 seconds
  });
};

export const useFetchCancelNotificationCount = () => {
  return useQuery({
    queryKey: ["CancelNotificationCount"], // cache will vary by param
    queryFn: fetchCancelNotificationCount,
    staleTime: 1000 * 15, // 15 seconds
  });
};

export const useFetchOutagesAssignedNotificationCount = () => {
  return useQuery({
    queryKey: ["OutagesAssignedNotificationCount"], // cache will vary by param
    queryFn: fetchOutagesAssignedNotificationCount,
    staleTime: 1000 * 15, // 15 seconds
  });
};

export const useNotificationCards = (params: CardParams) => {
  return {
    activeNotificationCount: {
      data: useActiveNotificationCount(params).data,
      isLoading: useActiveNotificationCount(params).isLoading,
      error: useActiveNotificationCount(params).error,
    },
    cancelNotificationCount: {
      data: useFetchCancelNotificationCount().data,
      isLoading: useFetchCancelNotificationCount().isLoading,
      error: useFetchCancelNotificationCount().error,
    },
    outagesAssignedNotificationCount: {
      data: useFetchOutagesAssignedNotificationCount().data,
      isLoading: useFetchOutagesAssignedNotificationCount().isLoading,
      error: useFetchOutagesAssignedNotificationCount().error,
    },
  };
};
export const useNotifcation = (
  page: number = 1,
  pageSize = 10,
  appliedFilters: TableFilter[] = []
) => {
  return useQuery({
    queryKey: ["NotificationGrid", page, pageSize, appliedFilters],
    queryFn: () =>
      fetchNotificationGrid({ page: page + 1, pageSize, appliedFilters }),
    staleTime: 1000 * 60 * 5,
  });
};
const keysToInvalidate = [
  ["NotificationGrid"],
  ["ActiveNotificationCount"],
  ["CancelNotificationCount"],
  ["OutagesAssignedNotificationCount"],
];
export const useDeleteNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostNotificationCancellation,
    onSuccess: () => {
      keysToInvalidate.forEach((key) =>
        queryClient.invalidateQueries({ queryKey: key })
      );
    },
  });
};
export const useCreateUnplannedOutage = () => {
  return useMutation({
    mutationFn: PostCreateUnplannedOutage,
  });
};
export const useStationWithAddress = ({
  city,
  district,
  neighborhood,
  stationId,
}: {
  city: string;
  district: string;
  neighborhood: string;
  stationId: string | number;
}) => {
  return useQuery({
    queryKey: ["StationWithAddress", city, district, neighborhood],
    queryFn: () =>
      fetchStationWithAddress({
        stationId,
      }),
    enabled: !!city && !!district && !!neighborhood && !!stationId, // only run if all are filled
    staleTime: 1000 * 60 * 5,
  });
};
export const useAssignToInterruption = ({
  notificationIds,
  outageId,
}: {
  notificationIds: number[];
  outageId?: number;
}) => {
  return useQuery({
    queryKey: ["ConnectNotificationChange", notificationIds, outageId],
    queryFn: () =>
      fetchAssignToInterruption({
        notificationIds,
        outageId,
      }),
    enabled: notificationIds?.length > 0 && !!outageId,
    staleTime: 1000 * 60 * 5,
  });
};
export const useAssignToInterruptionPost = () => {
  return useMutation({
    mutationFn: PostAssignToInterruptiopn,
  });
};
export const useSeperateInterruption = ({
  notificationIds,
  outageId,
}: {
  notificationIds: number[];
  outageId?: number;
}) => {
  return useQuery({
    queryKey: ["ConnectNotificationChange", notificationIds, outageId],
    queryFn: () =>
      fetchSeperateInterruption({
        notificationIds,
        outageId,
      }),
    enabled: notificationIds?.length > 0 && !!outageId,
    staleTime: 1000 * 60 * 5,
  });
};
export const useSeperateToInterruptionPost = () => {
  return useMutation({
    mutationFn: PostSeperateInterruption,
  });
};
