// api-methods.ts
import { axiosInstance } from "./axios/axios-instance";
import { constructGetParams } from "./construct-get-params";
import { GetData } from "@/types/api-method";

export const getData = async ({
  endPoint,
  type,
  dataParams = {},
  baseUrlKey = "main", // 👈 NEW: choose which base URL to use
  isHeaderJson = false,
  default_token = null,
  hasTenant = false,
}: GetData & {
  baseUrlKey?: "main" | "auth" | "analytics" | "notifications";
}) => {
  const options = { baseUrlKey, isHeaderJson, default_token, hasTenant };

  if (type === "post") {
    const body = isHeaderJson ? dataParams : new URLSearchParams(dataParams);
    return axiosInstance.post(endPoint, body, options);
  }

  if (type === "delete") {
    return axiosInstance.delete(endPoint, { ...options, data: dataParams });
  }

  const params = constructGetParams(dataParams);
  return axiosInstance.get(`${endPoint}${params}`, options);
};

export const getFormDataPost = async ({
  endPoint,
  formData,
  type = "post",
  baseUrlKey = "main",
  default_token,
  isHeaderJson = false,
  hasTenant = false,
  hasExcel = false,
}: {
  endPoint: string;
  formData: any;
  type?: "post" | "put";
  baseUrlKey?: "main" | "auth" | "analytics" | "notifications";
  default_token?: string;
  isHeaderJson?: boolean;
  hasTenant?: boolean;
  hasExcel?: boolean;
}) => {
  return axiosInstance.request({
    url: endPoint,
    method: type,
    data: formData,
    baseUrlKey,
    isHeaderJson,
    hasTenant,
    hasExcel,
    default_token,
  });
};
