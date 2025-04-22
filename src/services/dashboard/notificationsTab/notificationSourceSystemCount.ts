import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchNotificationSourceSystemCount() {
  return await getData({
    endPoint: `notification-source-system-count`,
    type: "get",
  });
}
