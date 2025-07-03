import {  getFormDataPost } from "@/lib/api-method/api-method-functions";

export async function fetchNotificationGrid({
  page,
  pageSize,
}: {
  page: number;
  pageSize: number;
}) {
  return await getFormDataPost({
    endPoint: `check-notification-grid`,
    type: "post",
    formData: {
      filtersAndSorting: {
        filters: [
          {
            key: "",
            value: "",
            filterType: "",
          },
        ],
        pageNumber: page,
        pageSize: pageSize,
        sorting: "notificationId Desc",
      },
    },
  });
}
