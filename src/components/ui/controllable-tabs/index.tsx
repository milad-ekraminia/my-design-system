import { useSelector } from "react-redux";
import { ControllableTabItem } from "./controllable-tab-item";
import "./controllable-tabs.scss";
export const ControllableTabs = ({
  refreshHandler,
  deleteHandler,
  clickHandler,
}: {
  refreshHandler: any;
  deleteHandler: any;
  clickHandler: any;
}) => {
  const tabs = useSelector((state: any) => state.outageTabs);
  const tabList = Object.entries(tabs).map(([tabId, data]) => ({
    tabId,
    ...(typeof data === "object" && data !== null ? data : {}),
  }));
  console.log("🚀 ~ tabList ~ tabList:", tabList)
  return (
    <div className="controllable-tabs">
      {tabList?.map((item: any) => {
        return (
          <ControllableTabItem
            data={item}
            key={item?.id}
            clickHandler={clickHandler}
            deleteHandler={deleteHandler}
            refreshHandler={refreshHandler}
          />
        );
      })}
    </div>
  );
};
