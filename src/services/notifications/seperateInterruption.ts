import {
  getData,
  getFormDataPost,
} from "@/lib/api-method/api-method-functions";

export async function fetchSeperateInterruption({
  notificationIds,
  outageId,
}: {
  notificationIds: number[];
  outageId?: number;
}) {
  const dataParams = {
    outageId,
    ...notificationIds.reduce((acc, id, index) => {
      acc[`notificationIds[${index}]`] = id;
      return acc;
    }, {} as Record<string, any>),
  };
  return await getData({
    endPoint: `disconnect-notification-change`,
    type: "get",
    dataParams,
  });
}
export async function PostSeperateInterruption({
  notificationIds,
  outageId,
}: {
  notificationIds: number[];
  outageId?: number;
}) {
  return await getFormDataPost({
    endPoint: `disconnect-notifications-to-outage?outageId=${outageId}`,
    type: "post",
    formData: [...notificationIds],
  });
}
