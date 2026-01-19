# API Error Handling Wrapper

This wrapper provides automatic error and success handling for React Query mutations and queries, eliminating the need to write repetitive error handling code.

## Features

- ✅ Automatic toast notifications for success and error responses
- ✅ Support for custom success handlers (e.g., status codes 600, 601, 602)
- ✅ Validation error handling
- ✅ Type-safe API responses
- ✅ Backward compatible with existing code

## API Response Structure

### Success Response (200)
```typescript
{
  "responseStatusCode": 0,
  "responseMessage": "string",
  "responseList": [/* data */]
}
```

### Error Response (400, 401, 403, 404, 500, 501)
```typescript
{
  "error": {
    "code": "string",
    "message": "string",
    "details": "string",
    "data": { /* additional data */ },
    "validationErrors": [
      {
        "message": "string",
        "members": ["string"]
      }
    ]
  }
}
```

## Usage

### Basic Mutation

```typescript
import { useApiMutation } from "@/hooks/use-api-handler";
import { createOutage } from "@/services/outages/create-outage";

function MyComponent() {
  const mutation = useApiMutation({
    mutationFn: createOutage,
    defaultSuccessMessage: "Kesinti başarıyla oluşturuldu",
  });

  const handleSubmit = () => {
    mutation.mutate({ dataParams: { /* ... */ } });
    // Success/error toasts are shown automatically!
  };

  return <button onClick={handleSubmit}>Create</button>;
}
```

### Mutation with Custom Success Handlers

```typescript
import { useApiMutation } from "@/hooks/use-api-handler";
import { useToast } from "@/providers/toast-provider";
import { useQueryClient } from "@tanstack/react-query";

function CreateOutageForm() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const mutation = useApiMutation({
    mutationFn: createPlannedOutage,
    customSuccessHandlers: {
      600: (response) => {
        showToast(
          response.responseMessage || "Kesinti zaten devam ediyor",
          "error"
        );
      },
      601: (response) => {
        showToast(
          response.responseMessage || "Üst hiyerarşide kesinti var",
          "error"
        );
      },
      602: (response) => {
        showToast(
          response.responseMessage || "Alt hiyerarşide kesinti var",
          "warning"
        );
      },
    },
    onSuccess: (response) => {
      // Custom logic after success
      queryClient.invalidateQueries({ queryKey: ["outages"] });
      reset();
      onClose();
    },
  });

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      mutation.mutate({ dataParams: formData });
    }}>
      {/* form fields */}
    </form>
  );
}
```

### Mutation with Silent Mode

```typescript
const mutation = useApiMutation({
  mutationFn: updateOutage,
  silent: true, // Don't show automatic toasts
  onSuccess: (response) => {
    // Handle success manually
    showCustomNotification(response.responseMessage);
  },
});
```

### Query with Error Handling

```typescript
import { useApiQuery } from "@/hooks/use-api-handler";

function OutageList() {
  const { data, isLoading } = useApiQuery({
    queryKey: ["outages"],
    queryFn: fetchOutages,
    // Errors are automatically shown, success is silent by default
  });

  if (isLoading) return <div>Loading...</div>;

  return <div>{/* render data */}</div>;
}
```

### Query with Success Toast

```typescript
const { data } = useApiQuery({
  queryKey: ["outages"],
  queryFn: fetchOutages,
  silent: false, // Show success toast
  defaultSuccessMessage: "Veriler başarıyla yüklendi",
});
```

## Migration from Existing Code

### Before
```typescript
const mutation = useMutation({
  mutationFn: createOutage,
  onSuccess: (response) => {
    const { responseStatusCode, responseMessage } = response || {};
    
    if (responseStatusCode === 600) {
      showToast(responseMessage || "Error message", "error");
      return;
    }
    
    showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
    queryClient.invalidateQueries({ queryKey: ["outages"] });
  },
  onError: (error) => {
    const apiError = error?.response?.data?.error;
    if (apiError) {
      showToast(apiError.message, "error");
    } else {
      showToast("İşlem Başarısız", "error");
    }
  },
});
```

### After
```typescript
const mutation = useApiMutation({
  mutationFn: createOutage,
  customSuccessHandlers: {
    600: (response) => showToast(response.responseMessage, "error"),
  },
  onSuccess: (response) => {
    queryClient.invalidateQueries({ queryKey: ["outages"] });
  },
});
```

## Options

### `ErrorHandlerOptions`

- `showToast?: (message: string, type: ToastType) => void` - Custom toast function
- `defaultSuccessMessage?: string` - Default success message (default: "İşleminiz başarıyla gerçekleştirilmiştir.")
- `defaultErrorMessage?: string` - Default error message (default: "İşlem Başarısız")
- `onSuccess?: (data: ApiSuccessResponse) => void` - Custom success callback
- `onError?: (error: ApiErrorResponse | AxiosError) => void` - Custom error callback
- `customSuccessHandlers?: Record<number, (response: ApiSuccessResponse) => void>` - Handle specific status codes
- `silent?: boolean` - Don't show automatic toasts (default: false for mutations, true for queries)

## Type Safety

All responses are typed:

```typescript
import { ApiSuccessResponse, ApiErrorResponse } from "@/types/api-response";

// Type guard functions
import { isApiSuccessResponse, isApiErrorResponse } from "@/types/api-response";

if (isApiSuccessResponse(data)) {
  // data is typed as ApiSuccessResponse
  console.log(data.responseList);
}
```

