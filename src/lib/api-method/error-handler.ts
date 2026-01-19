import { AxiosError } from "axios";
import {
  ApiError,
  ApiErrorResponse,
  ApiSuccessResponse,
  isApiErrorResponse,
  isApiSuccessResponse,
} from "@/types/api-response";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ErrorHandlerOptions {
  showToast?: (message: string, type: ToastType) => void;
  defaultSuccessMessage?: string;
  defaultErrorMessage?: string;
  onSuccess?: (data: any) => void;
  onError?: (error: ApiErrorResponse | AxiosError) => void;
  customSuccessHandlers?: Record<
    number,
    (response: ApiSuccessResponse) => void
  >;
  silent?: boolean; // If true, don't show toasts automatically
}

/**
 * Handles API success responses
 */
export const handleApiSuccess = <T = any>(
  response: any,
  options: ErrorHandlerOptions = {}
): ApiSuccessResponse<T> | null => {
  const {
    showToast,
    defaultSuccessMessage = "İşleminiz başarıyla gerçekleştirilmiştir.",
    onSuccess,
    customSuccessHandlers = {},
    silent = false,
  } = options;

  // Check if it's a success response
  // Also handle cases where response might be a plain object with status/message
  if (!isApiSuccessResponse(response)) {
    // Fallback: check if it looks like a success response (has responseStatusCode)
    if (
      response &&
      typeof response === "object" &&
      "responseStatusCode" in response &&
      !("error" in response)
    ) {
      // Treat as success response even if responseMessage is missing
      const fallbackResponse = {
        responseStatusCode: response.responseStatusCode || 0,
        responseMessage: response.responseMessage || defaultSuccessMessage,
        responseList: response.responseList || [],
      } as ApiSuccessResponse<T>;

      if (!silent && showToast) {
        showToast(
          fallbackResponse.responseMessage || defaultSuccessMessage,
          "success"
        );
      }

      if (onSuccess) {
        onSuccess(fallbackResponse);
      }

      return fallbackResponse;
    }
    return null;
  }

  const successResponse = response as ApiSuccessResponse<T>;
  const { responseStatusCode, responseMessage } = successResponse;

  // Handle custom status codes (like 600, 601, 602)
  // Custom handlers can override behavior, but we still show toast unless they handle it
  if (customSuccessHandlers[responseStatusCode]) {
    customSuccessHandlers[responseStatusCode](successResponse);
    // Don't return early - allow default toast to show if not silent
    // Custom handler can show its own toast if needed
  }

  // Default success handling (show toast unless silent or custom handler already handled it)
  if (!silent && showToast) {
    const message = responseMessage || defaultSuccessMessage;
    showToast(message, "success");
  }

  // Call custom success callback
  if (onSuccess) {
    onSuccess(successResponse);
  }

  return successResponse;
};

/**
 * Maps API error type to toast type
 */
const mapErrorTypeToToastType = (errorType?: string): ToastType => {
  if (!errorType) return "error";

  const normalizedType = errorType.toUpperCase();

  switch (normalizedType) {
    case "ERROR":
      return "error";
    case "WARNING":
      return "warning";
    case "INFO":
      return "info";
    case "QUESTION":
      return "info"; // Questions are shown as info
    case "SUCCESS":
      return "success";
    default:
      return "error";
  }
};

/**
 * Extracts error message from API error object
 */
const getErrorMessage = (
  apiErrorObj: ApiError,
  defaultErrorMessage: string
): string => {
  let errorMessage = apiErrorObj.message || defaultErrorMessage;

  // Prefer validation errors if present
  if (apiErrorObj.validationErrors && apiErrorObj.validationErrors.length > 0) {
    const validationMessages = apiErrorObj.validationErrors
      .map((ve) => ve.message)
      .join(", ");
    errorMessage = validationMessages || errorMessage;
  }

  // Also check for detail field (some APIs use "detail" instead of "details")
  if (!errorMessage || errorMessage === defaultErrorMessage) {
    errorMessage = (apiErrorObj as any).detail || errorMessage;
  }

  return errorMessage;
};

/**
 * Creates API error structure from Axios error response
 * Handles multiple error response formats
 */
const createApiErrorFromResponse = (
  errorData: any,
  status: number | undefined,
  defaultErrorMessage: string
): ApiErrorResponse => {
  // Handle different error response structures
  let errorMessage = defaultErrorMessage;
  let errorCode = status?.toString() || "UNKNOWN";
  let errorType: string | undefined;
  let errorDetails: string | undefined;
  let errorDataObj: Record<string, any> | undefined;
  let validationErrors: any[] | undefined;

  // Check if errorData has an error object (new format: { success: false, error: {...} })
  if (errorData?.error) {
    const err = errorData.error;
    // Extract message - check both message and detail fields
    errorMessage = err.message || err.detail || errorMessage;
    // Extract code - can be number or string
    errorCode = err.code?.toString() || errorCode;
    // Extract type - ERROR, WARNING, INFO, etc.
    errorType = err.type;
    // Extract details - check both detail and details fields
    errorDetails = err.detail || err.details;
    errorDataObj = err.data;
    validationErrors = err.validationErrors;
  } else if (errorData?.message) {
    // Direct message in errorData
    errorMessage = errorData.message;
    errorType = errorData.type;
  }

  return {
    error: {
      code: errorCode,
      message: errorMessage,
      type: errorType,
      details: errorDetails,
      data: errorDataObj,
      validationErrors: validationErrors,
    },
  };
};

/**
 * Handles network or other non-API errors
 */
const handleNetworkError = (
  error: any,
  options: ErrorHandlerOptions
): AxiosError => {
  const { showToast, onError, silent = false } = options;

  if (!silent && showToast) {
    showToast(
      error?.message || "Bağlantı hatası oluştu. Lütfen tekrar deneyin.",
      "error"
    );
  }

  if (onError) {
    onError(error);
  }

  return error;
};

/**
 * Handles API error responses
 */
export const handleApiError = (
  error: any,
  options: ErrorHandlerOptions = {}
): ApiErrorResponse | AxiosError => {
  const {
    showToast,
    defaultErrorMessage = "İşlem Başarısız",
    onError,
    silent = false,
  } = options;

  let apiError: ApiErrorResponse | null = null;

  // Check if it's an Axios error with response data
  console.log("🚀 ~ handleApiError ~ error:", error)
  if (error?.response?.data) {
    const errorData = error.response.data;

    // Check if it's already in the expected error format
    if (isApiErrorResponse(errorData)) {
      // Normalize the error structure to ensure it matches our expected format
      // Some APIs might have different field names (detail vs details, etc.)
      const normalizedError = errorData.error;
      apiError = {
        error: {
          code:
            normalizedError.code?.toString() ||
            error.response.status?.toString() ||
            "UNKNOWN",
          message:
            normalizedError.message ||
            (normalizedError as any).detail ||
            defaultErrorMessage,
          type: normalizedError.type || (normalizedError as any).type,
          details: normalizedError.details || (normalizedError as any).detail,
          data: normalizedError.data,
          validationErrors: normalizedError.validationErrors,
        },
      };
    } else if (errorData?.error || errorData?.success === false) {
      // Handle alternative error formats (e.g., { success: false, error: {...} })
      apiError = createApiErrorFromResponse(
        errorData,
        error.response.status || errorData.status,
        defaultErrorMessage
      );
    } else {
      // Fallback: try to create error from response
      apiError = createApiErrorFromResponse(
        errorData,
        error.response.status,
        defaultErrorMessage
      );
    }
  } else if (error?.error && isApiErrorResponse(error)) {
    // Direct error object
    apiError = error;
  } else if (error?.error || error?.success === false) {
    // Direct error object with alternative format
    apiError = createApiErrorFromResponse(
      error,
      error.status,
      defaultErrorMessage
    );
  } else {
    // Network or other errors
    return handleNetworkError(error, options);
  }

  // Handle API error
  if (apiError) {
    const errorMessage = getErrorMessage(apiError.error, defaultErrorMessage);
    const toastType = mapErrorTypeToToastType(apiError.error.type);

    // Show error toast with appropriate type
    if (!silent && showToast) {
      showToast(errorMessage, toastType);
    }

    // Call custom error callback
    if (onError) {
      onError(apiError);
    }
  }

  return apiError || error;
};

/**
 * Main handler that processes both success and error responses
 */
export const handleApiResponse = <T = any>(
  response: any,
  error: any,
  options: ErrorHandlerOptions = {}
): {
  success: ApiSuccessResponse<T> | null;
  error: ApiErrorResponse | AxiosError | null;
} => {
  if (error) {
    const handledError = handleApiError(error, options);
    return { success: null, error: handledError };
  }

  const handledSuccess = handleApiSuccess<T>(response, options);
  return { success: handledSuccess, error: null };
};
