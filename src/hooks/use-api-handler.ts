import React from "react";
import {
  useMutation,
  useQuery,
  UseMutationOptions,
  UseQueryOptions,
} from "@tanstack/react-query";
import { useToast } from "@/providers/toast-provider";
import {
  handleApiSuccess,
  handleApiError,
  ErrorHandlerOptions,
} from "@/lib/api-method/error-handler";
import { ApiSuccessResponse, ApiErrorResponse } from "@/types/api-response";
import { AxiosError } from "axios";

// Extended options that include our error handling options
export interface UseApiMutationOptions<
  TData = any,
  TVariables = any,
  TError = AxiosError
> extends Omit<
      UseMutationOptions<TData, TError, TVariables>,
      "onSuccess" | "onError"
    >,
    Omit<ErrorHandlerOptions, "onSuccess" | "onError"> {
  // Allow overriding onSuccess/onError but with our types
  onSuccess?: (data: ApiSuccessResponse<TData>, variables: TVariables) => void;
  onError?: (
    error: ApiErrorResponse | AxiosError,
    variables: TVariables
  ) => void;
}

export interface UseApiQueryOptions<TData = any, TError = AxiosError>
  extends Omit<UseQueryOptions<TData, TError>, "onSuccess" | "onError">,
    Omit<ErrorHandlerOptions, "onSuccess" | "onError"> {
  // Allow overriding onSuccess/onError but with our types
  onSuccess?: (data: ApiSuccessResponse<TData>) => void;
  onError?: (error: ApiErrorResponse | AxiosError) => void;
}

/**
 * Wrapper hook for useMutation with automatic error handling
 *
 * @example
 * ```tsx
 * const mutation = useApiMutation({
 *   mutationFn: createOutage,
 *   defaultSuccessMessage: "Kesinti başarıyla oluşturuldu",
 *   customSuccessHandlers: {
 *     600: (response) => {
 *       showToast(response.responseMessage, "error");
 *     }
 *   }
 * });
 *
 * // Use it without onSuccess/onError
 * mutation.mutate(data);
 * ```
 */
export function useApiMutation<
  TData = any,
  TVariables = any,
  TError = AxiosError
>(options: UseApiMutationOptions<TData, TVariables, TError>) {
  const { showToast } = useToast();
  const {
    onSuccess: customOnSuccess,
    onError: customOnError,
    showToast: customShowToast,
    silent = false,
    ...mutationOptions
  } = options;

  return useMutation<TData, TError, TVariables>({
    ...mutationOptions,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onSuccess: (data, variables, _context) => {
      // Handle success with automatic toast
      handleApiSuccess<TData>(data, {
        showToast: customShowToast || showToast,
        onSuccess: customOnSuccess
          ? (response) =>
              customOnSuccess(response as ApiSuccessResponse<TData>, variables)
          : undefined,
        silent,
        customSuccessHandlers: options.customSuccessHandlers,
        defaultSuccessMessage: options.defaultSuccessMessage,
        defaultErrorMessage: options.defaultErrorMessage,
      });
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onError: (error, variables, _context) => {
      console.log("🚀 ~ handleApiError ~ error:", error);
      // Handle error with automatic toast
      handleApiError(error, {
        showToast: customShowToast || showToast,
        onError: customOnError
          ? (err) => customOnError(err, variables)
          : undefined,
        silent,
        defaultSuccessMessage: options.defaultSuccessMessage,
        defaultErrorMessage: options.defaultErrorMessage,
      });
    },
  });
}

/**
 * Wrapper hook for useQuery with automatic error handling
 *
 * Note: React Query v5 deprecated onSuccess/onError in useQuery.
 * This wrapper uses useEffect to handle success/error after data/error changes.
 *
 * @example
 * ```tsx
 * const { data, isLoading } = useApiQuery({
 *   queryKey: ['outages'],
 *   queryFn: fetchOutages,
 *   defaultSuccessMessage: "Veriler başarıyla yüklendi"
 * });
 * ```
 */
export function useApiQuery<TData = any, TError = AxiosError>(
  options: UseApiQueryOptions<TData, TError>
) {
  const { showToast } = useToast();
  const {
    onSuccess: customOnSuccess,
    onError: customOnError,
    showToast: customShowToast,
    silent = true, // Queries are silent by default (no success toast)
    ...queryOptions
  } = options;

  const queryResult = useQuery<TData, TError>({
    ...queryOptions,
  });

  // Track if we've already handled this data/error to prevent duplicate calls
  const handledDataRef = React.useRef<any>(null);
  const handledErrorRef = React.useRef<any>(null);

  // Handle success using useEffect (React Query v5 compatible)
  React.useEffect(() => {
    if (
      queryResult.data &&
      queryResult.isSuccess &&
      handledDataRef.current !== queryResult.data
    ) {
      handledDataRef.current = queryResult.data;
      handleApiSuccess<TData>(queryResult.data, {
        showToast: customShowToast || showToast,
        onSuccess: customOnSuccess
          ? (response) => customOnSuccess(response as ApiSuccessResponse<TData>)
          : undefined,
        silent,
        customSuccessHandlers: options.customSuccessHandlers,
        defaultSuccessMessage: options.defaultSuccessMessage,
        defaultErrorMessage: options.defaultErrorMessage,
      });
    }
  }, [
    queryResult.data,
    queryResult.isSuccess,
    customShowToast,
    showToast,
    silent,
    customOnSuccess,
    options.customSuccessHandlers,
    options.defaultSuccessMessage,
    options.defaultErrorMessage,
  ]);

  // Handle error using useEffect
  React.useEffect(() => {
    if (
      queryResult.error &&
      queryResult.isError &&
      handledErrorRef.current !== queryResult.error
    ) {
      handledErrorRef.current = queryResult.error;
      handleApiError(queryResult.error, {
        showToast: customShowToast || showToast,
        onError: customOnError ? (err) => customOnError(err) : undefined,
        silent: false, // Always show errors for queries
        defaultSuccessMessage: options.defaultSuccessMessage,
        defaultErrorMessage: options.defaultErrorMessage,
      });
    }
  }, [
    queryResult.error,
    queryResult.isError,
    customShowToast,
    showToast,
    customOnError,
    options.defaultSuccessMessage,
    options.defaultErrorMessage,
  ]);

  return queryResult;
}
