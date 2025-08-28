import Drawer from "@/components/ui/drawer/drawer";
import { useOutageDetailWithOutage } from "@/hooks/outage/use-get-detail-drawer";
import OutageTreeDetailsDrawer from "./outage-tree-drawer-detail";
import { useSelector } from "react-redux";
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
  isLoading,
  parentItemData,
}: OperationsSectionProps) => {
  const tabs = useSelector((state: any) => state.outageTabs);
  const tabList: any = Object.entries(tabs).map(([tabId, data]) => ({
    tabId,
    ...(typeof data === "object" && data !== null ? data : {}),
  }));
  console.log("🚀 ~ OutageTreeDetails ~ tabs:", tabs, tabList);
  const activeOutageId = tabList?.find(
    (tab: any) => tab.isActive === true
  )?.outageId;
  const {
    data,
    isLoading: detailLoading,
    isPending,
  } = useOutageDetailWithOutage({
    outageId: clickedNode ? activeOutageId : selectedRows[0],
    clickedNode,
    ompId: clickedNode ? selectedRows[0] : undefined,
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
        activeOutageId={activeOutageId}
      />
    </Drawer>
  );
};
