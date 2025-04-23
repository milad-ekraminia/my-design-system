import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchNotificationGrid({
  page,
  pageSize,
}: {
  page: number;
  pageSize: number;
}) {
  return await getData({
    endPoint: `notification-grid`,
    type: "get",
    dataParams: { SkipCount: page, MaxResultCount: pageSize },
  });
}
