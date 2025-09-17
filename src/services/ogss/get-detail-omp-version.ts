import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchOutageDetailByType({
  omdId,
  version,
}: {
  omdId: number;
  version: number;
}) {
  return await getData({
    endPoint: `omp-network-detail-simulator-or-historical-outage?ompId=${omdId}&versionId=${version}`,
    type: "get",
  });
}
