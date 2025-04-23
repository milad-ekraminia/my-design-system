import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchNotificationGrid() {
  return await getData({
    endPoint: `notification-grid`,
    type: "get",
    dataParams: { SkipCount: 1, MaxResultCount: 10 },
  });
}

