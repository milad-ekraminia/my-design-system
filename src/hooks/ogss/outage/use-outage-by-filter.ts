import { PostOutageByFilter } from "@/services/ogss/outage/post-outage-by-filter";
import { useMutation } from "@tanstack/react-query";

export const useOutageByFilter = () => {
  return useMutation({
    mutationFn: PostOutageByFilter,
  });
};
