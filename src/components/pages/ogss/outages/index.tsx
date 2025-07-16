import { ActionRows } from "./action-rows";
import "./index.scss";
import { ListSideBar } from "./list-sidebar";
export const TreeOutagesWrapper = () => {
  return (
    <div className="tree-outages">
      <ActionRows />
      <div className="tree-outages__content">
        <ListSideBar activeItem={1} itemClickHandler={() => {}} />
      </div>
    </div>
  );
};
