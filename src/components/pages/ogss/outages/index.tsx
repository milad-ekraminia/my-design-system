import { ActionRows } from "./action-rows";
import "./index.scss";
import { ListSideBar } from "./list-sidebar";
import { OutageTreeWrapper } from "./outage-tree-wrapper";
export const TreeOutagesWrapper = () => {
  return (
    <div className="tree-outages">
      {/* <ActionRows /> */}
      <div className="tree-outages__content">
        <ListSideBar activeItem={1} itemClickHandler={() => {}} />
        <OutageTreeWrapper />
      </div>
    </div>
  );
};
