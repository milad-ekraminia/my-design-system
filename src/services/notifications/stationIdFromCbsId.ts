import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchStationIdFromCbsId({
  cbsIds,
}: {
  cbsIds: number[];
}) {
  return await getData({
    endPoint: `station-id-from-gis-id`,
    type: "get",
    dataParams: {
      cbsIds,
    },
  });
}
