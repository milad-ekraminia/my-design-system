import { getData } from "@/lib/api-method/api-method-functions";

interface Params {
  dataParams: {
    referenceDate?: string;
  };
  id: string;
}
export async function fetchActivePlannedOutage({ dataParams,id }: Params) {
  return await getData({
    endPoint: `${id}/active-planned-outage`,
    type: "get",
    dataParams,
  });
}
