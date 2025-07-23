import { useState } from "react";
import { ActionRows } from "./action-rows";
import "./index.scss";
import { ListSideBar } from "./list-sidebar";
import { OutageTreeWrapper } from "./outage-tree-wrapper";
export const TreeOutagesWrapper = () => {
  const [activeItem, setActiveItem] = useState<number | undefined>();
  return (
    <div className="tree-outages">
      <ActionRows />
      <div className="tree-outages__content">
        <ListSideBar activeItem={activeItem} itemClickHandler={setActiveItem} />
        <OutageTreeWrapper activeItem={activeItem} />
      </div>
    </div>
  );
};
