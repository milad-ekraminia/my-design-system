import { CardParams } from "@/types/services/cards";
import { useActiveUnplannedOutage, useFetchActivePlannedOutage, useFetchEnergizedOutage } from "../outage";

export const useOutageCards = (params: CardParams) => {
  return {
    activeUnplannedOutage: {
      data: useActiveUnplannedOutage(params).data,
      isLoading: useActiveUnplannedOutage(params).isLoading,
      error: useActiveUnplannedOutage(params).error,
    },
    activePlannedOutage: {
      data: useFetchActivePlannedOutage(params).data,
      isLoading: useFetchActivePlannedOutage(params).isLoading,
      error: useFetchActivePlannedOutage(params).error,
    },
    energizedOutage: {
      data: useFetchEnergizedOutage(params).data,
      isLoading: useFetchEnergizedOutage(params).isLoading,
      error: useFetchEnergizedOutage(params).error,
    },
  };
};
