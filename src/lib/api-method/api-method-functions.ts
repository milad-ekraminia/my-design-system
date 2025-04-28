/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosResponse } from "axios";

// types
import { constructHeaders } from "./construct-headers";
import { handleResponse } from "./response-handler";
import { constructGetParams } from "./construct-get-params";
import { GetData } from "@/types/api-method";

// env
const MAIN_URL = import.meta.env.VITE_API_MAIN_URL;
const AUTHENTICATION_URL = import.meta.env.VITE_API_AUTHENTICATION_URL;

// token

export const getData = async ({
  endPoint,
  type,
  dataParams = {},
  isToken = true,
  isHeaderJson = false,
  default_token = null,
  hasTenant = false,
}: GetData): Promise<any> => {
  // Determine the token to use
  const token = default_token;
  const headers = constructHeaders(token, isHeaderJson, hasTenant);

  const baseUrl = endPoint?.includes("connect/token")
    ? AUTHENTICATION_URL
    : MAIN_URL;

  if (type === "post") {
    const formData = isHeaderJson
      ? dataParams
      : new URLSearchParams(dataParams);

    const response: AxiosResponse<any> = await axios.post(
      `${baseUrl}${endPoint}`,
      formData,
      headers
    );

    return handleResponse(response);
  } else if (type === "delete") {
    try {
      const response: AxiosResponse<any> = await axios.delete(
        `${baseUrl}${endPoint}`,
        {
          ...headers,
          data: dataParams,
        }
      );
      return handleResponse(response);
    } catch (error) {
      return handleResponse(error as AxiosResponse);
    }
  } else {
    try {
      const formData = constructGetParams(dataParams);
      const response: AxiosResponse<any> = await axios.get(
        `${MAIN_URL}${endPoint}${formData}`,
        headers
      );
      return handleResponse(response);
    } catch (error) {
      return handleResponse(error as AxiosResponse);
    }
  }
};

export const getFormDataPost = async ({
  endPoint,
  formData,
  type = "post",
  default_token = undefined,
  isHeaderJson = false,
  hasTenant = false,
  hasExcel = false,
}: {
  endPoint: string;
  formData: any;
  default_token?: string;
  type: "post" | "put";
  isHeaderJson?: boolean;
  hasTenant?: boolean;
  hasExcel?: boolean;
}): Promise<any> => {
  const url = MAIN_URL + endPoint;
  const headers = constructHeaders(
    default_token,
    isHeaderJson,
    hasTenant,
    hasExcel
  );

  try {
    const response: AxiosResponse<any> = await axios[type](
      url,
      formData,
      headers
    );
    return handleResponse(response);
  } catch (error) {
    return handleResponse(error as AxiosResponse);
  }

  //   const response: AxiosResponse<any> = await axios[type](
  //     url,
  //     formData,
  //     headers,
  //   );

  //   if (response?.status === 200) {
  //     return response.data;
  //   } else {
  //     return response;
  //   }
};
