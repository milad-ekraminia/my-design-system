import { NetworkSvg } from "@/assets/icons/network-svg";
import Drawer from "@/components/ui/drawer/drawer";
import TreeChart from "@/components/ui/tree-chart/tree-chart";
import { getClassNames } from "@/helpers/get-class-names";
import { useState } from "react";
interface OutageTreeProps {
  selectedRows?: number[];
}
const OutageTree = ({ selectedRows = [] }: OutageTreeProps) => {
  const [treeChartModal, setTreeChartModal] = useState(false);
  const [modalSize, setModalSize] = useState<"" | "full">("");

  const optionsHandler = () => {
    setTreeChartModal(!treeChartModal);
  };
  const closeDrawer = () => {
    setTreeChartModal(false);
  };
  const modalSizeHanlder = () => {
    setModalSize(modalSize == "" ? "full" : "");
  };

  const IsMultiple = selectedRows.length > 1;
  return (
    <>
      <button
        className={getClassNames("menu-item", [[IsMultiple, "disabled"]])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler();
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <NetworkSvg stroke="#475467" />
            <span>Kesintiyi Ağaçta Göster</span>
          </div>
        </div>
      </button>
      <Drawer
        isOpen={treeChartModal}
        onClose={closeDrawer}
        hasFooter={false}
        isFull={modalSize}
      >
        <TreeChart
          title="Tek Hat Gösterimi"
          modalSizeHanlder={modalSizeHanlder}
        />
      </Drawer>
    </>
  );
};

export default OutageTree;
