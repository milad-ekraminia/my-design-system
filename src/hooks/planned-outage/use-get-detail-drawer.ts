import { STALE_TIMES } from "@/helpers/data/query";

import { fetchPlannedOutageDetailWithOutage } from "@/services/outages/planned-outage/planned-outage-details";
import { useQuery } from "@tanstack/react-query";

export const usePlannedOutageDetail = ({
  plannedOutageId,
}: {
  plannedOutageId: number;
}) => {
  return useQuery({
    queryKey: ["plannedOutageDetail", plannedOutageId],

    queryFn: () => {
      return fetchPlannedOutageDetailWithOutage({
        plannedOutageId,
      });
    },

    staleTime: STALE_TIMES.MEDIUM,

    enabled: !!plannedOutageId,
  });
};
