import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    referenceDate?: string;
  };
  id: string;
}
export async function fetchActiveNotificationCount({
  dataParams,
  id,
}: OutageParams) {
  return await getData({
    endPoint: `${id}/energized-outage`,
    type: "get",
    dataParams,
  });
}
