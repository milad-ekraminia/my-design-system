import { fetchTreeNodes, TreeParams } from "@/services/tree/treeNodes";
import { useQuery } from "@tanstack/react-query";

export const useOutageTreeNodes = (params: TreeParams) => {
  return useQuery({
    queryKey: ["outageTreeNodes", params],
    queryFn: () => fetchTreeNodes(params),
    enabled: !!params.outageId && !!params.requestReason && !!params.ompId,
  });
};
