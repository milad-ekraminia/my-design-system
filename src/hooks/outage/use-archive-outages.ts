import { postArchiveOutages } from "@/services/outages/archiveOutage";
import { useMutation } from "@tanstack/react-query";

export const useArchiveOutage = () => {

  return useMutation({
    mutationFn: postArchiveOutages,
  });
};
