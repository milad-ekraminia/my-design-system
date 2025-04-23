import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    description?: string;
  };
}
export async function PostNotificationCancellation({ dataParams }: OutageParams) {
  return await getData({
    endPoint: `notification-cancellation`,
    type: "post",
    dataParams,
  });
}
