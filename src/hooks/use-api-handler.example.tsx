// /**
//  * Example usage of useApiMutation and useApiQuery
//  * 
//  * This file demonstrates how to use the error handling wrapper
//  * in your components. You can delete this file after reviewing.
//  */

// import { useApiMutation, useApiQuery } from "./use-api-handler";
// import { useQueryClient } from "@tanstack/react-query";
// import { createOutage, fetchOutages } from "@/services/outages"; // Example service

// // Example 1: Simple mutation with automatic error handling
// export function SimpleMutationExample() {
//   const mutation = useApiMutation({
//     mutationFn: createOutage,
//     defaultSuccessMessage: "Kesinti başarıyla oluşturuldu",
//   });

//   const handleSubmit = () => {
//     mutation.mutate({ 
//       dataParams: { 
//         name: "Test Outage",
//         startDate: "2024-01-01"
//       } 
//     });
//     // Success/error toasts are shown automatically!
//   };

//   return <button onClick={handleSubmit}>Create Outage</button>;
// }

// // Example 2: Mutation with custom success handlers for specific status codes
// export function CustomHandlersExample() {
//   const queryClient = useQueryClient();

//   const mutation = useApiMutation({
//     mutationFn: createOutage,
//     customSuccessHandlers: {
//       // Handle specific status codes
//       600: (response) => {
//         // Custom handling for status 600
//         console.log("Status 600:", response.responseMessage);
//       },
//       601: (response) => {
//         // Custom handling for status 601
//         console.log("Status 601:", response.responseMessage);
//       },
//     },
//     onSuccess: (response) => {
//       // Additional logic after success
//       queryClient.invalidateQueries({ queryKey: ["outages"] });
//       console.log("Outage created:", response.responseList);
//     },
//   });

//   return (
//     <button onClick={() => mutation.mutate({ dataParams: {} })}>
//       Create with Custom Handlers
//     </button>
//   );
// }

// // Example 3: Mutation with silent mode (no automatic toasts)
// export function SilentMutationExample() {
//   const mutation = useApiMutation({
//     mutationFn: createOutage,
//     silent: true, // Don't show automatic toasts
//     onSuccess: (response) => {
//       // Handle success manually
//       console.log("Success:", response.responseMessage);
//       // Show custom notification
//     },
//     onError: (error) => {
//       // Handle error manually
//       console.error("Error:", error);
//     },
//   });

//   return (
//     <button onClick={() => mutation.mutate({ dataParams: {} })}>
//       Silent Mutation
//     </button>
//   );
// }

// // Example 4: Query with automatic error handling
// export function QueryExample() {
//   const { data, isLoading, error } = useApiQuery({
//     queryKey: ["outages"],
//     queryFn: fetchOutages,
//     // Errors are automatically shown
//     // Success is silent by default for queries
//   });

//   if (isLoading) return <div>Loading...</div>;
//   if (error) return <div>Error occurred (toast was shown automatically)</div>;

//   return <div>{/* Render data */}</div>;
// }

// // Example 5: Query with success toast
// export function QueryWithSuccessExample() {
//   const { data } = useApiQuery({
//     queryKey: ["outages"],
//     queryFn: fetchOutages,
//     silent: false, // Show success toast
//     defaultSuccessMessage: "Veriler başarıyla yüklendi",
//   });

//   return <div>{/* Render data */}</div>;
// }

// // Example 6: Migration from old code
// export function MigrationExample() {
//   const queryClient = useQueryClient();

//   // OLD WAY (before wrapper):
//   /*
//   const mutation = useMutation({
//     mutationFn: createOutage,
//     onSuccess: (response) => {
//       const { responseStatusCode, responseMessage } = response || {};
      
//       if (responseStatusCode === 600) {
//         showToast(responseMessage || "Error", "error");
//         return;
//       }
      
//       showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
//       queryClient.invalidateQueries({ queryKey: ["outages"] });
//     },
//     onError: (error) => {
//       const apiError = error?.response?.data?.error;
//       if (apiError) {
//         showToast(apiError.message, "error");
//       } else {
//         showToast("İşlem Başarısız", "error");
//       }
//     },
//   });
//   */

//   // NEW WAY (with wrapper):
//   const mutation = useApiMutation({
//     mutationFn: createOutage,
//     customSuccessHandlers: {
//       600: (response) => {
//         // Handle status 600
//         console.log(response.responseMessage);
//       },
//     },
//     onSuccess: (response) => {
//       queryClient.invalidateQueries({ queryKey: ["outages"] });
//     },
//     // Error handling is automatic!
//   });

//   return <button onClick={() => mutation.mutate({ dataParams: {} })}>
//     Migrated Mutation
//   </button>;
// }

