import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: any;
}
export async function PostCreateUnplannedOutage({ dataParams }: OutageParams) {
  const { cbsId } = dataParams;
  return await getData({
    endPoint: `manual-notification/${cbsId}`,
    type: "post",
    dataParams,
  });
}
export async function PostCreatePlannedOutage({ dataParams }: OutageParams) {
  const { cbsId } = dataParams;
  console.log("esfsef");
  return await getData({
    endPoint: `planned-outage/${cbsId}`,
    type: "post",
    dataParams,
  });
}
