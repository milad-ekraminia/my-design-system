import {  getFormDataPost } from "@/lib/api-method/api-method-functions";

export async function postPlannedArchiveOutages({ list }: { list: any }) {
  return await getFormDataPost({
    endPoint: `archive-planned-outage`,
    type: "post",
    formData: [...list],
  });
}