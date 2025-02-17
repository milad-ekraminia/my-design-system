import { DotSvg } from "@/assets/icons/dot-svg";
import { OverviewTooltipDataType } from "@/types/components/pages/dashboard";

const OverviewMapTooltip = ({ data }: { data: OverviewTooltipDataType }) => {
  return (
    <div
      className="overview-map-tooltip"
      style={{ left: data.x - 90, top: data.y - 270 }}
    >
      <h3>{data.info.areaName}</h3>
      <ul className="overview-map-tooltip__info">
        <li className="overview-map-tooltip__rows">
          <span className="title">Aktif Kesinti:</span>
          <div className="active">
            <DotSvg />
            <span>{data.info.activeOutage}</span>
          </div>
        </li>
        <li className="overview-map-tooltip__rows">
          <span className="title">Toplam Bildirim:</span>
          <span className="value">{data.info.notificationCount}</span>
        </li>
        <li className="overview-map-tooltip__rows">
          <span className="title">Plansız Kesinti:</span>
          <span className="value">{data.info.unplannedOutage}</span>
        </li>
        <li className="overview-map-tooltip__rows">
          <span className="title">Planlı Kesinti:</span>
          <span className="value">{data.info.plannedOutage}</span>
        </li>
      </ul>
    </div>
  );
};

export default OverviewMapTooltip;
