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
console.log(
  " selectedRowData?.outageID && selectedRowData?.ompId",
  selectedRowData?.outageID,
  selectedRowData?.ompId,
  selectedRowData
);
  return useQuery({
    queryKey: ["tree", selectedRowData?.outageID, selectedRows],
    queryFn: async () => {
      const res = await fetchTreeNodes({
        outageId: selectedRowData.outageID,
        ompId: selectedRowData.ompId,
        requestReason: 1,
      });
      return transformTreeData(res);
    },
    enabled: !!selectedRowData?.outageID && !!selectedRowData?.ompId,
    staleTime: 5 * 60 * 1000,
  });
};
