import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
  dataParams: {
    start?: string;
    end: string;
    statusId: number;
  };
}
export async function fetchNumberOfInterruptionsByDay({
  dataParams,
}: OutageParams) {
  return await getData({
    endPoint: `number-of-interruptions-by-day`,
    type: "get",
    dataParams,
  });
}
