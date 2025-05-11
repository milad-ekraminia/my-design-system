import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: any;
  cbsId?: string | number;
}
export async function PostOutagesCancellation({
  dataParams,
  cbsId,
}: OutageParams) {
  return await getData({
    endPoint: `manual-notification/${cbsId}`,
    type: "post",
    dataParams,
  });
}
