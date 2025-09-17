import axios, {
  AxiosResponse,
  InternalAxiosRequestConfig,
  AxiosError,
} from "axios";
import { handleResponse, handleError } from "./axios-responce-handler";

const axiosInstance = axios.create({
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // choose baseURL dynamically
    if ((config as any).isAuthRequest) {
      config.baseURL = import.meta.env.VITE_API_AUTHENTICATION_URL;
    } else {
      config.baseURL = import.meta.env.VITE_API_MAIN_URL;
    }

    config.headers = config.headers ?? {};
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => handleResponse(response),
  (error: AxiosError) => handleError(error)
);

export default axiosInstance;
