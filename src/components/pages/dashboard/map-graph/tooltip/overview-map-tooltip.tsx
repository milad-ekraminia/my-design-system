import { DotSvg } from "@/assets/icons/dot-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { OverviewTooltipDataType } from "@/types/components/pages/dashboard";

const OverviewMapTooltip = ({
  data,
}: {
  data: OverviewTooltipDataType | null;
}) => {
  const isVisible = data !== null;
  const position = isVisible
    ? { left: data.x - 90, top: data.y - 270 }
    : { left: 200, top: 20 };

  return (
    <div
      className={getClassNames("overview-map-tooltip", [
        [isVisible, "visible"],
      ])}
      style={position}
    >
      <h3>{data?.info.areaName}</h3>
      <ul className="overview-map-tooltip__info">
        <li className="overview-map-tooltip__rows">
          <span className="title">Aktif Kesinti:</span>
          <div className="active">
            <DotSvg />
            <span>{data?.info.activeOutage}</span>
          </div>
        </li>
        <li className="overview-map-tooltip__rows">
          <span className="title">Plansız Kesinti Aktif:</span>
          <span className="value">{data?.info.unplannedOutage}</span>
        </li>
        <li className="overview-map-tooltip__rows">
          <span className="title">Planlı Kesinti Aktif:</span>
          <span className="value">{data?.info.plannedOutage}</span>
        </li>
        <li className="overview-map-tooltip__rows">
          <span className="title">Toplam Bildirim:</span>
          <span className="value">{data?.info.notificationCount}</span>
        </li>
      </ul>
    </div>
  );
};

export default OverviewMapTooltip;
