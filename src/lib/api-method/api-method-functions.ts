// api-methods.ts
import { axiosInstance } from "./axios/axios-instance";
import { constructGetParams } from "./construct-get-params";
import { CustomAxiosConfig, GetData } from "@/types/api-method";

export const getData = async ({
  endPoint,
  type,
  dataParams = {},
  baseUrlKey = "main",
  isHeaderJson = false,
  default_token = null,
  hasTenant = false,
}: GetData & Omit<CustomAxiosConfig, "url" | "method">) => {
  const options: CustomAxiosConfig = {
    baseUrlKey,
    isHeaderJson,
    default_token,
    hasTenant,
  };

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

// api-methods.ts
export const getFormDataPost = async ({
  endPoint,
  formData,
  type = "post",
  baseUrlKey = "main",
  default_token,
  hasTenant = false,
  hasExcel = false,
  isHeaderJson, // optional now
}: {
  endPoint: string;
  formData: any;
  type?: "post" | "put";
} & CustomAxiosConfig) => {
  // Automatically detect if we should send JSON
  const shouldSendJson =
    typeof formData === "object" &&
    formData !== null ||
    Array.isArray(formData)
      ? true
      : false;

  return axiosInstance.request({
    url: endPoint,
    method: type,
    data: formData,
    baseUrlKey,
    hasTenant,
    hasExcel,
    default_token,
    isHeaderJson: isHeaderJson ?? shouldSendJson, // use auto detection if not explicitly set
  } as CustomAxiosConfig);
};
