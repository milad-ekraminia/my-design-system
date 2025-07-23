import { CloseSvg } from "@/assets/icons/close-svg";
import { RefreshSvg } from "@/assets/icons/refresh-svg";
import { getClassNames } from "@/helpers/get-class-names";

export const ControllableTabItem = ({
  data,
  refreshHandler,
  deleteHandler,
  clickHandler,
}: {
  data: any;
  refreshHandler: any;
  deleteHandler: any;
  clickHandler: any;
}) => {
  const isActive = data?.isActive;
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
        {data?.outageId} - {data?.ompName}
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
          if (isActive) {
            deleteHandler(data?.id);
          }
        }}
      >
        <CloseSvg stroke={isActive ? "#344054" : undefined} />
      </button>
    </button>
  );
};
