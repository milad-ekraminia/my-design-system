import { fetchActiveNotificationCount } from "@/services/dashboard/cards";
import { fetchCancelNotificationCount, fetchOutagesAssignedNotificationCount } from "@/services/notifications/cards";
import { CardParams } from "@/types/services/cards";
import { useQuery } from "@tanstack/react-query";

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
    }
  };
};