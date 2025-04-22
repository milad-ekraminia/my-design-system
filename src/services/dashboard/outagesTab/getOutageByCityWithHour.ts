import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchOutageByCityWithHour() {
  return await getData({
    endPoint: `outage-by-city-with-hour-group`,
    type: "get",
  });
}
