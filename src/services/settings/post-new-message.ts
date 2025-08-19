import { getData } from "@/lib/api-method/api-method-functions";

export async function postNewMessage({
  message,
  messageCategory,
}: {
  message: any;
  messageCategory: any;
}) {
  console.log("🚀 ~ postNewMessage ~ message:", message)
  return await getData({
    endPoint: `message-template/?category=${messageCategory}&message=${message}`,
    type: "post",
  });
}
