import { ControllableTabs } from "@/components/ui/controllable-tabs";
import { TreeContent } from "./tree-content";

export const OutageTreeWrapper = () => {
  return (
    <div className="outage-tree-wrapper">
      <ControllableTabs
        refreshHandler={() => {}}
        deleteHandler={() => {}}
        clickHandler={() => {}}
      />
      <TreeContent />
    </div>
  );
};
