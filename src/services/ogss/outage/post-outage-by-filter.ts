import { getFormDataPost } from "@/lib/api-method/api-method-functions";

export async function PostOutageByFilter({
  isActive,
  appliedFilters,
  page,
  pageSize,
  sorting,
}: {
  isActive: boolean;
  appliedFilters: any;
  page: number;
  pageSize: number;
  sorting?: string;
}) {
  return await getFormDataPost({
    endPoint: `outages-by-filter?isActive=${isActive}`,
    type: "post",
    formData: {
      filtersAndSorting: {
        filters: appliedFilters,
        pageNumber: page,
        pageSize: pageSize,
        sorting: sorting,
      },
    },
  });
}
