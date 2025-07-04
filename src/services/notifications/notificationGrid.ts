import {  getFormDataPost } from "@/lib/api-method/api-method-functions";
import { TableFilter } from "@/types/table-filter";

export async function fetchNotificationGrid({
  page,
  pageSize,
  appliedFilters,
}: {
  page: number;
  pageSize: number;
  appliedFilters: TableFilter[];
}) {
  const normalizedFilters = appliedFilters.map((filter) => {
    if (Array.isArray(filter.value)) {
      return {
        ...filter,
        value: filter.value.join(","),
      };
    }
    return filter;
  });
  return await getFormDataPost({
    endPoint: `check-notification-grid`,
    type: "post",
    formData: {
      filtersAndSorting: {
        filters: [...normalizedFilters],
        pageNumber: page,
        pageSize: pageSize,
        sorting: "notificationId Desc",
      },
    },
  });
}
