import { PostFileDelete } from "@/services/file-delete";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useFileDelete = ({ queryKey }: any) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (fileId: number) => PostFileDelete(fileId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
  });
};
