import { getFormDataPost } from "@/lib/api-method/api-method-functions";

interface NotificationCancellationParams {
  list: number[];
  description?: string;
}
export async function PostNotificationCancellation({
  list,
  description,
}: NotificationCancellationParams) {
  return await getFormDataPost({
    endPoint: `notification-cancellation?description=${description}`,
    type: "post",
    formData: [...list],
  });
}
