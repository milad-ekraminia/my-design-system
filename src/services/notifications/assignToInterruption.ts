import {
  getData,
  getFormDataPost,
} from "@/lib/api-method/api-method-functions";

export async function fetchAssignToInterruption({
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
    endPoint: `connect-notification-change`,
    type: "get",
    dataParams,
  });
}
export async function PostAssignToInterruptiopn({
  notificationIds,
  outageId,
}: {
  notificationIds: number[];
  outageId?: number;
}) {
  return await getFormDataPost({
    endPoint: `connect-notifications-to-manual-outage?outageId=${outageId}`,
    type: "post",
    formData: [...notificationIds],
  });
}
