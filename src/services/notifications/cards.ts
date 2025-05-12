import { getData } from "@/lib/api-method/api-method-functions";
import { CardParams } from "@/types/services/cards";

export async function fetchActiveNotificationCount({
  referenceDate,
  dateType,
}: CardParams) {
  return await getData({
    endPoint: `${dateType}/active-notification-count`,
    type: "get",
    dataParams: { referenceDate },
  });
}

export async function fetchCancelNotificationCount() {
  return await getData({
    endPoint: `cancel-notification-count`,
    type: "get",
  });
}

export async function fetchOutagesAssignedNotificationCount() {
  return await getData({
    endPoint: `outages-assigned-notification-count`,
    type: "get",
  });
}
