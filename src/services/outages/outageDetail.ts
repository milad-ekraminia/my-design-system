import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchOutageDetailWithOutage({
  outageId,
}: {
  outageId: number;
}) {
  return await getData({
    endPoint: `outage-detail-with-outage-id/${outageId}`,
    type: "get",
  });
}
export async function fetchOutageDetailCombinedDeductions({
  outageId,
  page,
  pageSize,
}: {
  outageId: number;
  page: number;
  pageSize: number;
}) {
  return await getData({
    endPoint: `merged-outages-from-outage`,
    type: "get",
    dataParams: {
      SkipCount: page,
      MaxResultCount: pageSize,
      OutageId: outageId,
    },
  });
}
export async function fetchOutageDetailNotifications({
  outageId,
  page,
  pageSize,
}: {
  outageId: number;
  page: number;
  pageSize: number;
}) {
  return await getData({
    endPoint: `notifications-for-an-outage`,
    type: "get",
    dataParams: {
      SkipCount: page,
      MaxResultCount: pageSize,
      OutageId: outageId,
    },
  });
}
export async function fetchOutageDetailDevices({
  outageId,
  page,
  pageSize,
  OmpId,
}: {
  outageId: number;
  OmpId: number;
  page: number;
  pageSize: number;
}) {
  return await getData({
    endPoint: `monitoring-system-list`,
    type: "get",
    dataParams: {
      SkipCount: page,
      MaxResultCount: pageSize,
      OutageId: outageId,
      OmpId,
    },
  });
}
export async function fetchOutageDetailListDocuments({
  outageId,
  page,
  pageSize,
}: {
  outageId: number;
  page: number;
  pageSize: number;
}) {
  return await getData({
    endPoint: `check-outage-document-list/${outageId}`,
    type: "get",
    dataParams: {
      SkipCount: page,
      MaxResultCount: pageSize,
      OutageId: outageId,
    },
  });
}
