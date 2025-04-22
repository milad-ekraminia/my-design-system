import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchPlumbedNotificationRate() {
  return await getData({
    endPoint: `plumbed-notification-rate`,
    type: "get",
  });
}
