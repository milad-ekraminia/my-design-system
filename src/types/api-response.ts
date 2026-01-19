// API Response Types based on the provided schema

export interface ApiSuccessResponse<T = any> {
  responseStatusCode: number;
  responseMessage: string;
  responseList?: T[]; // Made optional as some responses might not have it
}

export interface ValidationError {
  message: string;
  members: string[];
}

export interface ApiError {
  code: string;
  message: string;
  type?: string; // ERROR, WARNING, INFO, QUESTION, etc.
  details?: string;
  data?: Record<string, any>;
  validationErrors?: ValidationError[];
}

export interface ApiErrorResponse {
  error: ApiError;
}

// Union type for all possible API responses
export type ApiResponse<T = any> = ApiSuccessResponse<T> | ApiErrorResponse;

// Type guard to check if response is an error
export const isApiErrorResponse = (
  response: any
): response is ApiErrorResponse => {
  return response && typeof response === "object" && "error" in response;
};

// Type guard to check if response is a success
// More flexible - only requires responseStatusCode and responseMessage
export const isApiSuccessResponse = <T = any>(
  response: any
): response is ApiSuccessResponse<T> => {
  return (
    response &&
    typeof response === "object" &&
    "responseStatusCode" in response &&
    "responseMessage" in response &&
    !("error" in response) // Ensure it's not an error response
  );
};
