import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    referenceDate?: string;
    id: number;
  };
}
export async function fetchPlannedAndUnplannedOutageRate({
  dataParams,
}: OutageParams) {
  return await getData({
    endPoint: `2/planned-and-unplanned-outage-rate`,
    type: "get",
    dataParams,
  });
}
