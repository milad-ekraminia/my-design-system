import {  getFormDataPost } from "@/lib/api-method/api-method-functions";
import { TableFilter } from "@/types/table-filter";

export async function fetchOutageGrid({
  page,
  pageSize,
  appliedFilters,
}: {
  page: number;
  pageSize: number;
  appliedFilters: TableFilter[];
}) {
  return await getFormDataPost({
    endPoint: `check-outage-grid`,
    type: "post",
    formData: {
      filtersAndSorting: {
        filters: [...appliedFilters],
        pageNumber: page,
        pageSize: pageSize,
        sorting: "outageId Desc",
      },
    },
  });
}
