// hooks/notifications/use-address-data.ts
import {
  useCityAddressData,
  useDistrictsAddressData,
  useNeighborhoodsAddresses,
  useFullAddresses,
  useOmpAddresses,
} from "@/hooks/notifications/use-get-address";

export const useAddressData = ({
  city,
  district,
  neighborhood,
  stationId,
}: {
  city: string;
  district: string;
  neighborhood: string;
  stationId: string | number;
}) => {
  const { data: cities, isLoading: isCitiesLoading } = useCityAddressData();
  const { data: districts, isLoading: isDistrictsLoading } =
    useDistrictsAddressData({ cityId: city });
  const { data: neighbourhoods, isLoading: isneighbourhoodsLoading } =
    useNeighborhoodsAddresses({ cityId: city, districtID: district });
  const { data: fullAddressData, isLoading: isFullAddressLoading } =
    useFullAddresses({
      cityId: city,
      districtID: district,
      neighbourhood: neighborhood,
    });
  const { data: ompData, isLoading: isOmpDataLoading } = useOmpAddresses({
    cityId: city,
    districtID: district,
    neighbourhood: neighborhood,
    stationId,
  });

  return {
    cities,
    districts,
    neighbourhoods,
    fullAddressData,
    ompData,
    loadingStates: {
      isCitiesLoading,
      isDistrictsLoading,
      isneighbourhoodsLoading,
      isFullAddressLoading,
      isOmpDataLoading,
    },
  };
};
