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
    staleTime: 1000 * 60 * 5,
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
    staleTime: 1000 * 60 * 5,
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
    staleTime: 1000 * 60 * 5,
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
    staleTime: 1000 * 60 * 5,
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
    staleTime: 1000 * 60 * 5,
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
    staleTime: 1000 * 60 * 5,
  });
};
