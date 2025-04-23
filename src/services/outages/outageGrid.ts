import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchOutageGrid() {
  return await getData({
    endPoint: `outage-grid`,
    type: "get",
    dataParams: { SkipCount: 1, MaxResultCount:10 },
  });
}
