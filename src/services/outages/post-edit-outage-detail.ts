import { getFormDataPost } from "@/lib/api-method/api-method-functions";

export async function PostEditOutageDetail({
  reason,
  cause,
  source,
  outageId,
}: {
  reason: any;
  cause: any;
  source: any;
  outageId: any;
}) {
  return await getFormDataPost({
    endPoint: `update-outage-from-frontend`,
    type: "post",
    formData: {
      outageId: outageId,
      outageCause: cause,
      outageSource: source,
      outageReason: reason,
    },
  });
}
