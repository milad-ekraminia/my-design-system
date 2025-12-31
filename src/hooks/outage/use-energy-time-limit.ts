import { fetchEnergyTimeLimit } from "@/services/outages/fetch-energy-time-limit";
import { useQuery } from "@tanstack/react-query";

export const useEnergyTimeLimit = ({ outageId }: { outageId: number }) => {
  return useQuery({
    queryKey: ["EnergyTimeLimit", outageId],
    queryFn: () =>
      fetchEnergyTimeLimit({
        outageId,
      }),
    enabled: !!outageId,
  });
};
