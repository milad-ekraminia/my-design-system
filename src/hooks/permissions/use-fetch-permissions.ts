import { useQuery } from "@tanstack/react-query";
import { fetchPermissions } from "@/services/permissions/fetch-permissions";
import { STALE_TIMES } from "@/helpers/data/query";

/**
 * React Query hook to fetch user permissions
 */
export const useFetchPermissions = () => {
  // Fetch permissions using React Query
  const {
    data: permissionsData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["permissions"],
    queryFn: () => {
      return fetchPermissions({ providerKey: "hi" });
    },
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
    retry: 1,
    refetchOnWindowFocus: false,
  });

  return {
    permissions: permissionsData?.items || [],
    isLoading,
    error,
    userId: "hi",
    refetch,
  };
};
