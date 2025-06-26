import { PostFileDownload } from "@/services/file-download";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useFileDownload = ({ queryKey}:any) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (fileId: number) => PostFileDownload(fileId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
  });
};
