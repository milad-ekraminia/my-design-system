import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchStationIdFromCbsId({
  cbsIds,
}: {
  cbsIds: any[];
}) {
  console.log("🚀 ~ cbsIds:", cbsIds);
  const ids = cbsIds?.map((item) => {
    return item?.outageNetworkGisId;
  });
  return await getData({
    endPoint: `station-id-from-gis-id`,
    type: "get",
    dataParams: {
      cbsIds: [ids],
    },
  });
}
