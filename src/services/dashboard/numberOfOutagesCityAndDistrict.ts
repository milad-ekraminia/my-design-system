import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    referenceDate?: string;
    id: number;
  };
}
export async function fetchNumberOfOutagesCityAndDistrict({
  dataParams,
}: OutageParams) {
  return await getData({
    endPoint: `2/number-of-outages-city-and-district`,
    type: "get",
    dataParams,
  });
}
