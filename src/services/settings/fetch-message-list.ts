import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchMessageList({ categoryId }: { categoryId: number }) {
  return await getData({
    endPoint: `message-template/${categoryId}`,
    type: "get",
    baseUrlKey: "sms",
  });
}
