import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    start?: string;
    end: string;
  };
}
export async function fetchNotificationByCity({ dataParams }: OutageParams) {
  return await getData({
    endPoint: `notification-by-city`,
    type: "get",
    dataParams,
  });
}
