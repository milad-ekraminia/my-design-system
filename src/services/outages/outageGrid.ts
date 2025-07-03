import {  getFormDataPost } from "@/lib/api-method/api-method-functions";

export async function fetchOutageGrid({
  page,
  pageSize,
}: {
  page: number;
  pageSize: number;
}) {
  return await getFormDataPost({
    endPoint: `check-outage-grid`,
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
        sorting: "outageId Desc",
      },
    },
  });
}
