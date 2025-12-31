import { getFormDataPost } from "@/lib/api-method/api-method-functions";

export async function fetchEnergyTimeLimit({ outageId }: { outageId: number }) {
  return await getFormDataPost({
    endPoint: `check-notification-grid`,
    type: "post",
    formData: {
      filtersAndSorting: {
        filters: [
          { key: "outageId", filterType: "equals", value: `${outageId}` },
        ],
        pageNumber: 1,
        pageSize: 20,
        sorting: "createdAt Desc",
      },
    },
  });
}
