import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchPlannedOutageDetailWithOutage({
  plannedOutageId,
}: {
  plannedOutageId: number;
}) {
  try {
    return await getData({
      endPoint: `planned-outage-detail/${plannedOutageId}`,
      type: "get",
    });
  } catch (err: any) {
    throw new Error(
      err?.response?.data?.error?.message ??
        err?.response?.data?.message ??
        "Beklenmeyen bir hata oluştu"
    );
  }
}
