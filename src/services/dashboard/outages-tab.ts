import { getData } from "@/lib/api-method/api-method-functions";
import { numberOfInterruptionsByDayParams } from "@/types/services/chart.type";
interface OutageParams {
  dataParams: {
    start?: string;
    end: string;
    statusId: number;
  };
}
export async function fetchOutageByCityWithHour() {
  return await getData({
    endPoint: `outage-by-city-with-hour-group`,
    type: "get",
  });
}

export async function fetchNumberOfInterruptionsByDay({ start, end, statusId }: numberOfInterruptionsByDayParams) {
  return await getData({
    endPoint: `number-of-interruptions-by-day`,
    type: "get",
    dataParams: { start, end, statusId },
  });
}
