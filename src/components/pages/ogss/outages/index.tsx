import { useState } from "react";
import { ActionRows } from "./action-rows";
import "./index.scss";
import { ListSideBar } from "./list-sidebar";
import { OutageTreeWrapper } from "./outage-tree-wrapper";
import { useDispatch } from "react-redux";
import { setOutageDataForTab } from "@/store/app/outage-tabs-slice";
export const TreeOutagesWrapper = () => {
  const dispatch = useDispatch();
  const [activeItem, setActiveItem] = useState<number | undefined>();
  const itemTreeClickHandler = (data: any) => {
    dispatch(
      setOutageDataForTab({
        tabId: "3467-BUE82H15",
        data: {
          outageId: data?.id,
          ompId: data?.ompId,
          requestReason: data?.requestReason,
        },
      })
    );
  };
  return (
    <div className="tree-outages">
      <ActionRows />
      <div className="tree-outages__content">
        <ListSideBar
          activeItem={activeItem}
          itemClickHandler={setActiveItem}
        />
        <OutageTreeWrapper activeItem={activeItem} />
      </div>
    </div>
  );
};
