import { PostFileDelete } from "@/services/file-delete";
import { useMutation } from "@tanstack/react-query";

export const useFileDelete = () => {

  return useMutation({
    mutationFn: ({ fileId }: { fileId: number }) => PostFileDelete(fileId),
  });
};
