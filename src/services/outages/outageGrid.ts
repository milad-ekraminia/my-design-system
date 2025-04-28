import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchOutageGrid({page , pageSize}: {page: number, pageSize: number}) {
  return await getData({
    endPoint: `outage-grid`,
    type: "get",
    dataParams: { SkipCount: page, MaxResultCount: pageSize },
  });
}
