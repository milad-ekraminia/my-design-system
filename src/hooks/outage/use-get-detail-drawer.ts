import { fetchOutageDetailWithOutage } from "@/services/outages/outageDetail";
import { useQuery } from "@tanstack/react-query";

export const useOutageDetailWithOutage = () => {
  return useQuery({
    queryKey: ["GetOutageDetailWithOutage"],

    queryFn: () => fetchOutageDetailWithOutage,
    staleTime: 1000 * 60 * 5,
  });
};
