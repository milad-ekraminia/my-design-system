import { transformTreeData } from "@/helpers/tree-utils";
import { fetchTreeNodes } from "@/services/tree/treeNodes";
import { useQuery } from "@tanstack/react-query";

export const useTreeData = ({
  outageData,
  selectedRows = [],
}: {
  outageData: any;
  selectedRows?: number[];
}) => {
  const selectedRowData = outageData.find((item: any) =>
    selectedRows?.includes(item.outageID)
  );


  return useQuery({
    queryKey: ["tree", selectedRowData?.outageID, selectedRows],
    queryFn: async () => {
      const res = await fetchTreeNodes({
        outageId: selectedRowData.outageID,
        ompId: selectedRowData.networkElementId,
        requestReason: 1,
      });
      return transformTreeData(res);
    },
    enabled: !!selectedRowData?.outageID && !!selectedRowData?.networkElementId,
    staleTime: 5 * 60 * 1000,
  });
};
