import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  description?: string;
  status: number;
}
export async function PostOutagesCancellation(dataParams: OutageParams) {
  return await getData({
    endPoint: `OutagesCancellation`,
    type: "post",
    dataParams: { ...dataParams },
  });
}
