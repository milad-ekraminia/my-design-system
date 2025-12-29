import { PostEditOutageDetail } from "@/services/outages/post-edit-outage-detail";
import { useMutation } from "@tanstack/react-query";

export const useEditOutageDetail = () => {
  return useMutation({
    mutationFn: PostEditOutageDetail,
  });
};
