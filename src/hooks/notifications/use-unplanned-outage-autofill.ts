// hooks/notifications/use-unplanned-outage-autofill.ts
import { useDetailLocation } from "@/hooks/outage/use-detail-location";

export const useUnplannedOutageAutofill = ({
  stationId,
}: {
  stationId?: any;
}) => {
  const { data } = useDetailLocation({ stationId });
  console.log("🚀 ~ useUnplannedOutageAutofill ~ stationId:", stationId)

  // Normalize the response to always return an array of responseList
  return data?.responseList ?? [];
};
