import { ControllableTabItem } from "./controllable-tab-item";
import "./controllable-tabs.scss";
export const ControllableTabs = ({
  tabList,
  activeItem,
  refreshHandler,
  deleteHandler,
  clickHandler,
}: {
  tabList: any;
  activeItem: any;
  refreshHandler: any;
  deleteHandler: any;
  clickHandler: any;
}) => {
  return (
    <div className="controllable-tabs">
      {tabList?.map((item: any) => {
        return (
          <ControllableTabItem
            data={item}
            key={item?.id}
            isActive={activeItem == item?.id}
            clickHandler={clickHandler}
            deleteHandler={deleteHandler}
            refreshHandler={refreshHandler}
          />
        );
      })}
    </div>
  );
};
