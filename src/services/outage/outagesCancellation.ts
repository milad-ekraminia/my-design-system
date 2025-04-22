import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    description?: string;
    status: number;
  };
}
export async function PostOutagesCancellation({ dataParams }: OutageParams) {
  return await getData({
    endPoint: `api/controlcenter/board/outages-cancellation`,
    type: "post",
    dataParams,
  });
}
