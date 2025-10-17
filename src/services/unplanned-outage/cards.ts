import { getData } from "@/lib/api-method/api-method-functions";
import {
  ActiveUnplannedOutageResponse,
  ArchievedOutageResponse,
  EnergizedOutageResponse,
} from "@/types/components/pages/outage";
import { CardParams } from "@/types/services/cards";

export async function fetchActiveUnplannedOutage({
  referenceDate,
  dateType,
}: CardParams): Promise<ActiveUnplannedOutageResponse> {
  return await getData<ActiveUnplannedOutageResponse>({
    endPoint: `${dateType}/active-unplanned-outage`,
    type: "get",
    dataParams: { referenceDate },
  });
}

export async function fetchEnergizedOutage({
  referenceDate,
  dateType,
}: CardParams): Promise<EnergizedOutageResponse> {
  return await getData<EnergizedOutageResponse>({
    endPoint: `${dateType}/energized-outage`,
    type: "get",
    dataParams: { referenceDate },
  });
}
export async function fetchArchiveOutageCount({
  referenceDate,
}: CardParams): Promise<ArchievedOutageResponse> {
  return await getData<ArchievedOutageResponse>({
    endPoint: `archive-outage-count`,
    type: "get",
    dataParams: { referenceDate },
  });
}
