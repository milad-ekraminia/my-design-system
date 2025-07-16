import { CloseSvg } from "@/assets/icons/close-svg";
import { RefreshSvg } from "@/assets/icons/refresh-svg";

export const ControllableTabItem = ({
  data,
  isActive = false,
  refreshHandler,
  deleteHandler,
  clickHanlder,
}: {
  data: any;
  isActive?: boolean;
  refreshHandler: any;
  deleteHandler: any;
  clickHanlder: any;
}) => {
  return (
    <button
      type="button"
      className="controllable-tabs-item"
      onClick={() => {
        if (!isActive) {
          clickHanlder(data?.id);
        }
      }}
    >
      <span>{data?.title}</span>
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
