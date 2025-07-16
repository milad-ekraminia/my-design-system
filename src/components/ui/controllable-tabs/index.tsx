import { ControllableTabItem } from "./controllable-tab-item";
import "./controllable-tabs.scss";
export const ControllableTabs = ({
  tabList,
  activeItem,
  refreshHandler,
  deleteHandler,
  clickHanlder,
}: {
  tabList: any;
  activeItem: any;
  refreshHandler: any;
  deleteHandler: any;
  clickHanlder: any;
}) => {
  return (
    <div className="controllable-tabs">
      {tabList?.map((item: any) => {
        return (
          <ControllableTabItem
            data={item}
            key={item?.id}
            isActive={activeItem == item?.id}
            clickHanlder={clickHanlder}
            deleteHandler={deleteHandler}
            refreshHandler={refreshHandler}
          />
        );
      })}
    </div>
  );
};
