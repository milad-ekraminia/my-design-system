import { ControllableTabs } from "@/components/ui/controllable-tabs";
import { TreeContent } from "./tree-content";
const tabList = [
  { id: 1, title: "3467-BUE82H15" },
  { id: 2, title: "347-CUE82H15" },
];
export const OutageTreeWrapper = () => {
  return (
    <div className="outage-tree-wrapper">
      {/*  <ControllableTabs
        tabList={tabList}
        activeItem={1}
        refreshHandler={() => {}}
        deleteHandler={() => {}}
        clickHanlder={() => {}}
      />
      <TreeContent /> */}
      <div className="tree-outages__wrapper">
        Lütfen sol taraftan bir kesinti seçiniz.
      </div>
    </div>
  );
};
