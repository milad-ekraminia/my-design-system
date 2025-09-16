import { postPlannedEnergizeInterruption } from "@/services/planned-outage/planned-energize-interruption";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const usePlannedEnergizeInterruption = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postPlannedEnergizeInterruption,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outages"] });
    },
  });
};
