import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  list: number[];
  description: string;
  status: number;
}
export async function PostOutagesCancellation({list, description, status}: OutageParams) {
  return await getData({
    endPoint: `outages-cancellation?description=${description}&status=${status}`,
    type: "post",
    dataParams : {list},
    isHeaderJson: true,
  });
}
