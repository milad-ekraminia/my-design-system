import Tabs from "@/components/ui/tabs/tabs";

import { openDrawer } from "@/store/app/drawer-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";

import { outageTreeDetailsTabs } from "@/helpers/data/outage-tree-detail";
import { DetailInterruptions } from "./details/details-interuptions";
import DataDetails from "./details/data-details";
import { DetailTreeNotifications } from "./details/details-notification";
import { DetailTreeDevices } from "./details/detailts-device";
import { DetailControlls } from "./details/detail-controlls";
import { searchNodeInTree } from "@/helpers/get-matching-node-names";
import {
  HighlightType,
  setHighlightedNodes,
} from "@/store/app/highlighted-nodes-slice";
interface DetailsDrawerProps {
  onClose: () => void;
  selectedRows: any;
  detailData?: any;
  isDetailLoading?: boolean;
  clickedNode?: boolean;
  treeData: any;
}
const OutageTreeDetailsDrawer = ({
  onClose,
  selectedRows: chosenRows,
  detailData,
  isDetailLoading,
  clickedNode,
  treeData,
}: DetailsDrawerProps) => {
  const [activeTab, setActiveTab] = useState("data");

  const dispatch = useDispatch();

  const handleRowClick = (id: any, rowData: any, type: string) => {
    setActiveTab("data");
    onClose();
    dispatch(openDrawer({ title: "TBC524", type, id, rowData }));
  };
  const effectiveTabs = clickedNode
    ? [
        ...outageTreeDetailsTabs,
        {
          title: "Periyodik Kontroller",
          value: "controlls",
          id: 5,
        },
      ]
    : outageTreeDetailsTabs;
    console.log(
      "🚀 ~ NodeElementHandler ~ matchedNodeNames:",
      
      treeData
    );
  const NodeElementHandler = (rowData: any, type: HighlightType) => {
    const matchedNodeNames = searchNodeInTree(treeData, rowData?.ompName);
    if (matchedNodeNames.length > 0) {
      dispatch(
        setHighlightedNodes({
          type,
          nodeNames: matchedNodeNames,
        })
      );
    }
    onClose();
  };
  return (
    <div className="outage-details-drawer">
      <Tabs
        tabs={effectiveTabs}
        activeTab={activeTab}
        onTabClick={setActiveTab}
      />

      {activeTab == "data" ? (
        <DataDetails data={detailData} isDetailLoading={isDetailLoading} />
      ) : null}
      {activeTab == "interruptions" ? (
        <DetailInterruptions
          chosenRows={chosenRows[0]}
          handleRowClick={handleRowClick}
          NodeElementHandler={NodeElementHandler}
        />
      ) : null}
      {activeTab == "notifications" ? (
        <DetailTreeNotifications
          chosenRows={chosenRows[0]}
          handleRowClick={handleRowClick}
          NodeElementHandler={NodeElementHandler}
        />
      ) : null}
      {activeTab == "devices" ? (
        <DetailTreeDevices
          chosenRows={chosenRows[0]}
          NodeElementHandler={NodeElementHandler}
        />
      ) : null}
      {activeTab == "controlls" ? <DetailControlls /> : null}
    </div>
  );
};

export default OutageTreeDetailsDrawer;
