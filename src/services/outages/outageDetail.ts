import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchOutageDetailWithOutage({
  outageId,
}: {
  outageId: number;
}) {
  return await getData({
    endPoint: `outage-detail-with-outage-id/${outageId}`,
    type: "get",
  });
}
