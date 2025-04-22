import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    referenceDate?: string;
  };
  id: string;
}
export async function fetchActiveUnplannedOutage({
  dataParams,
  id,
}: OutageParams) {
  return await getData({
    endPoint: `${id}/active-unplanned-outage`,
    type: "get",
    dataParams,
  });
}
