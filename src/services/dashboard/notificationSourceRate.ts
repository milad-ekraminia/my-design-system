import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    referenceDate?: string;
    id: number;
  };
}
export async function fetchNotificationSourceRate({
  dataParams,
}: OutageParams) {
  return await getData({
    endPoint: `2/notification-source-rate`,
    type: "get",
    dataParams,
  });
}
