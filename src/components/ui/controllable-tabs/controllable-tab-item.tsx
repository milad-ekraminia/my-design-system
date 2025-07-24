import { CloseSvg } from "@/assets/icons/close-svg";
import { RefreshSvg } from "@/assets/icons/refresh-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { removeOutageTab } from "@/store/app/outage-tabs-slice";
import { useDispatch } from "react-redux";

export const ControllableTabItem = ({
  data,
  refreshHandler,
  clickHandler,
}: {
  data: any;
  refreshHandler: any;
  clickHandler: any;
}) => {
  const isActive = data?.isActive;
  const dispatch = useDispatch();
  const deleteHandler = () => {
    if (data?.isActive) {
      dispatch(removeOutageTab(data?.tabId));
      console.log("🚀 ~ deleteHandler ~ data?.id:", data)
    }
  };
  return (
    <button
      type="button"
      className={getClassNames("controllable-tabs-item", [
        [data?.isActive, "active"],
      ])}
      onClick={() => {
        if (!isActive) {
          clickHandler(data?.id);
        }
      }}
    >
      <span>
        {data?.outageId} {data?.ompName ? `- ${data?.ompName}` : ""}
      </span>
      <button
        type="button"
        onClick={() => {
          if (isActive) {
            refreshHandler(data?.id);
          }
        }}
      >
        <RefreshSvg stroke={isActive ? "#344054" : undefined} />
      </button>
      <button
        type="button"
        onClick={() => {
          deleteHandler();
        }}
      >
        <CloseSvg stroke={isActive ? "#344054" : undefined} />
      </button>
    </button>
  );
};
