import Drawer from "@/components/ui/drawer/drawer";
import { useOutageDetailWithOutage } from "@/hooks/outage/use-get-detail-drawer";
import OutageTreeDetailsDrawer from "./outage-tree-drawer-detail";
interface OperationsSectionProps {
  selectedRows: number[];
  isDrawerOpen: boolean;
  clickedNode: boolean;
  closeDrawer: () => void;
  treeData: any;
  isLoading: any;
  parentItemData: any;
}
export const OutageTreeDetails = ({
  selectedRows,
  isDrawerOpen,
  closeDrawer,
  clickedNode,
  treeData,
  isLoading,parentItemData
}: OperationsSectionProps) => {
  console.log("🚀 ~ OutageTreeDetails ~ treeData:", treeData);
  const { data, isLoading:detailLoading, isPending } = useOutageDetailWithOutage({
    outageId: selectedRows[0],
  });
  return (
    <Drawer
      isOpen={isDrawerOpen}
      onClose={() => {
        closeDrawer();
      }}
      title={isLoading ? "yükleniyor..." : data?.stationName ?? "-"}
      hasFooter={false}
      size={"lg"}
      closeBtnText={undefined}
      submitBtnText={undefined}
    >
      <OutageTreeDetailsDrawer
        onClose={closeDrawer}
        detailData={data}
        isDetailLoading={isLoading || detailLoading || isPending}
        selectedRows={selectedRows}
        clickedNode={clickedNode}
        treeData={treeData}
        parentItemData={parentItemData}
      />
    </Drawer>
  );
};
