import { STALE_TIMES } from "@/helpers/data/query";
import { fetchActiveNotificationCount } from "@/services/dashboard/cards";
import {
  fetchAssignToInterruption,
  PostAssignToInterruptiopn,
} from "@/services/notifications/assignToInterruption";
import {
  fetchCancelNotificationCount,
  fetchOutagesAssignedNotificationCount,
} from "@/services/notifications/cards";
import {
  PostCreatePlannedOutage,
  PostCreateUnplannedOutage,
  PostUnplannedOutageFromExistingNotifications,
} from "@/services/notifications/createUnplannedOutage";
import { PostNotificationCancellation } from "@/services/notifications/notificationCancellation";
import { fetchNotificationGrid } from "@/services/notifications/notificationGrid";
import {
  fetchSeperateInterruption,
  PostSeperateInterruption,
} from "@/services/notifications/seperateInterruption";
import { fetchStationIdFromCbsId } from "@/services/notifications/stationIdFromCbsId";
import { fetchStationWithAddress } from "@/services/notifications/stationWithAddres";
import { CardParams } from "@/types/services/cards";
import { TableFilter } from "@/types/table-filter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useActiveNotificationCount = (params: CardParams) => {
  return useQuery({
    queryKey: ["ActiveNotificationCount", params], // cache will vary by param
    queryFn: () => fetchActiveNotificationCount(params),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useFetchCancelNotificationCount = () => {
  return useQuery({
    queryKey: ["CancelNotificationCount"], // cache will vary by param
    queryFn: fetchCancelNotificationCount,
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};

export const useFetchOutagesAssignedNotificationCount = () => {
  return useQuery({
    queryKey: ["OutagesAssignedNotificationCount"], // cache will vary by param
    queryFn: fetchOutagesAssignedNotificationCount,
    staleTime: STALE_TIMES.SHORT, // 15 seconds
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
  appliedFilters: TableFilter[] = [],
  sorting?: { field: string; direction: "Asc" | "Desc" } | null
) => {
  return useQuery({
    queryKey: ["NotificationGrid", page, pageSize, appliedFilters, sorting],
    queryFn: () =>
      fetchNotificationGrid({
        page: page + 1,
        pageSize,
        appliedFilters,
        sorting,
      }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes

    refetchInterval: 1000 * 60 * 5,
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
export const useUnplannedOutageFromExistingNotifications = () => {
  return useMutation({
    mutationFn: PostUnplannedOutageFromExistingNotifications,
  });
};
export const useCreateUnplannedOutage = () => {
  return useMutation({
    mutationFn: PostCreateUnplannedOutage,
  });
};
export const useCreatePlannedOutage = () => {
  return useMutation({
    mutationFn: PostCreatePlannedOutage,
  });
};

export const useStationIdFromCbsId = ({ cbsIds }: { cbsIds: any }) => {
  return useQuery({
    queryKey: ["GetStationIdFromGisId", cbsIds],
    queryFn: () =>
      fetchStationIdFromCbsId({
        cbsIds,
      }),
    enabled: cbsIds?.length > 0,
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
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
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
  });
};
export const useAssignToInterruption = ({
  notificationsId,
  outageId,
}: {
  notificationsId: number[];
  outageId?: number;
}) => {
  return useQuery({
    queryKey: ["ConnectNotificationChange", notificationsId, outageId],
    queryFn: () =>
      fetchAssignToInterruption({
        notificationsId,
        outageId,
      }),
    enabled: notificationsId?.length > 0 && !!outageId,
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
  });
};
export const useAssignToInterruptionPost = () => {
  return useMutation({
    mutationFn: PostAssignToInterruptiopn,
  });
};
export const useSeperateInterruption = ({
  notificationsId,
  outageId,
}: {
  notificationsId: number[];
  outageId?: number;
}) => {
  return useQuery({
    queryKey: ["ConnectNotificationChange", notificationsId, outageId],
    queryFn: () =>
      fetchSeperateInterruption({
        notificationsId,
        outageId,
      }),
    enabled: notificationsId?.length > 0 && !!outageId,
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
  });
};
export const useSeperateToInterruptionPost = () => {
  return useMutation({
    mutationFn: PostSeperateInterruption,
  });
};
