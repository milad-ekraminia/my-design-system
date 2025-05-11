import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: any;
}
export async function PostCreateUnplannedOutage({ dataParams }: OutageParams) {
  return await getData({
    endPoint: `manual-notification`,
    type: "post",
    dataParams,
  });
}
