import { STALE_TIMES } from "@/helpers/data/query";
import {
  fetchAddress,
  fetchAddressWithStationId,
} from "@/services/notifications/get-address";
import { useQuery } from "@tanstack/react-query";

export const useCityAddressData = () => {
  return useQuery({
    queryKey: ["getCitiesAddresses"],
    queryFn: () => fetchAddress({}),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
  });
};
export const useDistrictsAddressData = ({
  cityId,
}: {
  cityId: number | string;
}) => {
  return useQuery({
    queryKey: ["getDistrictsAddresses", cityId],
    queryFn: () => fetchAddress({ city: cityId }),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
    enabled: !!cityId,
  });
};
export const useNeighborhoodsAddresses = ({
  cityId,
  districtID,
}: {
  cityId: number | string;
  districtID: number | string;
}) => {
  return useQuery({
    queryKey: ["getneighborhoodsAddresses", cityId, districtID],
    queryFn: () => fetchAddress({ city: cityId, district: districtID }),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
    enabled: !!cityId && !!districtID,
  });
};
export const useFullAddresses = ({
  cityId,
  districtID,
  neighbourhood,
}: {
  cityId: number | string;
  districtID: number | string;
  neighbourhood: number | string;
}) => {
  return useQuery({
    queryKey: ["getFullAddresses", cityId, districtID, neighbourhood],
    queryFn: () =>
      fetchAddress({ city: cityId, district: districtID, neighbourhood }),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
    // 15 seconds
    enabled: !!cityId && !!districtID && !!neighbourhood,
  });
};
export const useOmpAddresses = ({
  cityId,
  districtID,
  neighbourhood,
  stationId,
}: {
  cityId: number | string;
  districtID: number | string;
  neighbourhood: number | string;
  stationId: number | string;
}) => {
  return useQuery({
    queryKey: ["getOmpAddresses", cityId, districtID, neighbourhood, stationId],
    queryFn: () =>
      fetchAddressWithStationId({
        city: cityId,
        district: districtID,
        neighbourhood,
        stationId,
      }),
    staleTime: STALE_TIMES.SHORT, // 15 seconds
    // 15 seconds
    enabled: !!cityId && !!districtID && !!neighbourhood && !!stationId,
  });
};
