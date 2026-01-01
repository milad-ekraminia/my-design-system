import { STALE_TIMES } from "@/helpers/data/query";
import { fetchAllAddress } from "@/services/fetch-all-address";
import { useQuery } from "@tanstack/react-query";

export const useGetAllAddress = () => {
  return useQuery({
    queryKey: ["GetAllAddress"],
    queryFn: () => fetchAllAddress(),
    staleTime: STALE_TIMES.LONG,
  });
};
