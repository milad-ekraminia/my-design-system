import { STALE_TIMES } from "@/helpers/data/query";
import {
  fetchOutageDetailCombinedDeductions,
  fetchOutageDetailDevices,
  fetchOutageDetailListDocuments,
  fetchOutageDetailLogs,
  fetchOutageDetailNotifications,
  fetchOutageDetailWithOutage,
} from "@/services/outages/outageDetail";
import { useQuery } from "@tanstack/react-query";

export const useOutageDetailWithOutage = ({
  outageId,
}: {
  outageId: number;
}) => {
  return useQuery({
    queryKey: ["GetOutageDetailWithOutage", outageId],

    queryFn: () => fetchOutageDetailWithOutage({ outageId }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes

    enabled: !!outageId,
  });
};
export const useOutageDetailCombinedDeductions = ({
  outageId,
  page = 1,
  pageSize = 10,
}: {
  outageId: number;
  page?: number;
  pageSize?: number;
}) => {
  return useQuery({
    queryKey: ["GetMergedOutagesFromOutage", outageId, page, pageSize],

    queryFn: () =>
      fetchOutageDetailCombinedDeductions({
        outageId,
        page: page + 1,
        pageSize,
      }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
  });
};
export const useOutageDetailNotifications = ({
  outageId,
  page = 1,
  pageSize = 10,
}: {
  outageId: number;
  page?: number;
  pageSize?: number;
}) => {
  return useQuery({
    queryKey: ["GetNotificationsForAnOutage", outageId, page, pageSize],

    queryFn: () =>
      fetchOutageDetailNotifications({
        outageId,
        page: page + 1,
        pageSize,
      }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
  });
};
export const useOutageDetailLogs = ({
  outageId,
  page = 1,
  pageSize = 10,
}: {
  outageId: number;
  page?: number;
  pageSize?: number;
}) => {
  return useQuery({
    queryKey: ["CheckLogs", outageId, page, pageSize],

    queryFn: () =>
      fetchOutageDetailLogs({
        outageId,
        page: page + 1,
        pageSize,
      }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
    enabled: !!outageId,
  });
};
export const useOutageDetailDevices = ({
  outageId,
  OmpId,
  page = 1,
  pageSize = 10,
}: {
  outageId: number;
  page?: number;
  pageSize?: number;
  OmpId: number;
}) => {
  return useQuery({
    queryKey: ["GetMonitoringSystemList", outageId, page, pageSize, OmpId],

    queryFn: () =>
      fetchOutageDetailDevices({
        outageId,
        page: page + 1,
        pageSize,
        OmpId,
      }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
    enabled: !!outageId || !!OmpId,
  });
};
export const useOutageDetailListDocuments = ({
  outageId,
}: {
  outageId: number;
  page?: number;
  pageSize?: number;
}) => {
  return useQuery({
    queryKey: ["CheckOutageDocumentList", outageId],

    queryFn: () =>
      fetchOutageDetailListDocuments({
        outageId,
      }),
    staleTime: STALE_TIMES.MEDIUM, // 5 minutes
  });
};
