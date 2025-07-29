import { fetchOutageDetailAddress } from "@/services/outages/outageDetail";
import { useQuery } from "@tanstack/react-query";

export const useDetailLocation = ({ stationId }: { stationId: number }) => {
  return useQuery({
    queryKey: ["GetAddressWithStationId", stationId],

    queryFn: () => fetchOutageDetailAddress({ stationId }),
    staleTime: 1000 * 60 * 5,
    enabled: !!stationId,
  });
};

