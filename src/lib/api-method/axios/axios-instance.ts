// axios-instance.ts
import axios, { AxiosResponse, AxiosError } from "axios";
import { handleResponse, handleError } from "./axios-responce-handler";

// ENV
const MAIN_URL = import.meta.env.VITE_API_MAIN_URL;
const AUTH_URL = import.meta.env.VITE_API_AUTHENTICATION_URL;
const ANALYTICS_URL = import.meta.env.VITE_API_ANALYTICS_URL;
const NOTIFICATIONS_URL = import.meta.env.VITE_API_NOTIFICATIONS_URL;

const baseUrls: Record<string, string> = {
  main: MAIN_URL,
  auth: AUTH_URL,
  analytics: ANALYTICS_URL,
  notifications: NOTIFICATIONS_URL,
};

export const axiosInstance = axios.create({
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    // ✅ config.baseUrlKey now works without error
    if (config.baseUrlKey && baseUrls[config.baseUrlKey]) {
      config.baseURL = baseUrls[config.baseUrlKey];
    } else {
      config.baseURL = baseUrls.main;
    }

    // headers setup
    config.headers = config.headers ?? {};
    const token = config.default_token ?? localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.hasExcel) {
      config.headers["Content-Type"] =
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    } else if (config.isHeaderJson) {
      config.headers["Content-Type"] = "application/json";
    } else {
      config.headers["Content-Type"] = "application/x-www-form-urlencoded";
    }

    if (config.hasTenant) {
      const tenantId = localStorage.getItem("tenantId");
      if (tenantId) {
        config.headers["X-Tenant-ID"] = tenantId;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => handleResponse(response),
  (error: AxiosError) => handleError(error)
);
