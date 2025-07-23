import { ControllableTabs } from "@/components/ui/controllable-tabs";
import { TreeContent } from "./tree-content";
const tabList = [
  { id: 1, title: "3467-BUE82H15" },
  { id: 2, title: "347-CUE82H15" },
];
export const OutageTreeWrapper = ({ activeItem }: { activeItem: number | undefined }) => {
  return (
    <div className="outage-tree-wrapper">
      <ControllableTabs
        tabList={tabList}
        activeItem={activeItem}
        refreshHandler={() => {}}
        deleteHandler={() => {}}
        clickHandler={() => {}}
      />
      <TreeContent />
      <div className="tree-outages__wrapper">
        Lütfen sol taraftan bir kesinti seçiniz.
      </div>
    </div>
  );
};
