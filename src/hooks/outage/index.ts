import { fetchOutageGrid } from "@/services/outages/outageGrid";
import { PostOutagesCancellation } from "@/services/outages/outagesCancellation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useOutages = () => {
  return useQuery({
    queryKey: ["OutageGrid "],
    queryFn: () => fetchOutageGrid(),
    staleTime: 1000 * 60 * 5,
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
