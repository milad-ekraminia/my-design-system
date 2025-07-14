import { fetchAddress } from "@/services/notifications/get-address";
import { useQuery } from "@tanstack/react-query";

// export interface AddressItem {
//   cityCode: number;
//   cityName: string;
//   districtCode?: number;
//   districtName?: string;
//   neighbourhoodCode?: number;
//   neighbourhoodName?: string;
//   ompName?: string;
//   stationId?: number;
//   cbsId?: number;
// }

// interface Params {
//   city?: string | number;
//   district?: string | number;
//   neighbourhood?: string | number;
// }

// export const useAddressData = (
//   params: Params,
//   options?: UseQueryOptions<AddressItem[], Error>
// ) => {
//   const { city, district, neighbourhood } = params;

//   const defaultEnabled =
//     city == null && district == null && neighbourhood == null
//       ? true // no params → get all cities
//       : neighbourhood != null
//       ? true // have all three → get full details
//       : district != null
//       ? true // city + district → get neighbourhood list
//       : city != null; // just city → get district list

//   return useQuery<AddressItem[], Error>({
//     queryKey: ["GetAddressData", city, district, neighbourhood],
//     queryFn: () => fetchAddress({ city, district, neighbourhood }),
//     staleTime: 1000 * 60 * 5,
//     enabled: options?.enabled ?? defaultEnabled,
//     ...options,
//   });
// };
export const useCityAddressData = () => {
  return useQuery({
    queryKey: ["getCitiesAddresses"],
    queryFn: () => fetchAddress({}),
    staleTime: 1000 * 15,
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
    staleTime: 1000 * 15, // 15 seconds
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
    staleTime: 1000 * 15,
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
    staleTime: 1000 * 15, // 15 seconds
    enabled: !!cityId && !!districtID && !!neighbourhood,
  });
};
