// hooks/useOutages.ts
import { createOutage, deleteOutage, fetchOutages, OutageParams, updateOutage } from "@/services/outage/outagesCancellation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useOutages = (params: OutageParams) => {
  return useQuery({
    queryKey: ["outages", params], // cache will vary by param
    queryFn: () => fetchOutages(params),
    staleTime: 1000 * 60 * 5,
  });
};
export const useCreateOutage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOutage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outages"] });
    },
  });
};

export const useUpdateOutage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateOutage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outages"] });
    },
  });
};

export const useDeleteOutage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteOutage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outages"] });
    },
  });
};