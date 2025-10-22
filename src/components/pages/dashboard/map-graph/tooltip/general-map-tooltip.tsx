import { getClassNames } from "@/helpers/get-class-names";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { GeneralTooltipDataType } from "@/types/components/pages/dashboard";

const GeneralMapTooltip = ({
  data,
}: {
  data: GeneralTooltipDataType | null;
}) => {
  const { activeTab } = useTabContext() ?? { activeTab: "overview" };
  const isVisible = data !== null;
  const position = isVisible
    ? { left: data?.x - 90, top: data?.y - 100 }
    : { left: 250, top: 20 };

  if (activeTab === "outages") {
    return (
      <div
        className={getClassNames("general-map-tooltip", [
          [isVisible, "visible"],
        ])}
        style={position}
      >
        <h5>{data?.info?.cityName}</h5>
        <ul className="overview-map-tooltip__info">
          <li className="overview-map-tooltip__rows">
            <span className="title">Planlı Kesinti Aktif:</span>
            <span className="value">
              {data?.info?.district?.activePlanned ?? 0}
            </span>
          </li>
          <li className="overview-map-tooltip__rows">
            <span className="title">Plansız Kesinti Aktif:</span>
            <span className="value">
              {data?.info?.district?.activeUnplanned ?? 0}
            </span>
          </li>
          <li className="overview-map-tooltip__rows">
            <span className="title">Toplam Kesinti:</span>
            <span className="value">
              {data?.info?.district?.totalCount ?? 0}
            </span>
          </li>
        </ul>
      </div>
    );
  } else if (activeTab === "notifications") {
    return (
      <div
        className={getClassNames("general-map-tooltip", [
          [isVisible, "visible"],
        ])}
        style={position}
      >
        <h5>{data?.info?.cityName}</h5>
        <ul className="overview-map-tooltip__info">
          <li className="overview-map-tooltip__rows">
            <span className="title">Toplam Bildirim:</span>
            <span className="value">
              {data?.info?.district?.totalNotifications ?? 0}
            </span>
          </li>
          <li className="overview-map-tooltip__rows">
            <span className="title">OSOS:</span>
            <span className="value">
              {data?.info?.district?.ososNotifications ?? 0}
            </span>
          </li>
          <li className="overview-map-tooltip__rows">
            <span className="title">SCADA:</span>
            <span className="value">
              {data?.info?.district?.scadaNotifications ?? 0}
            </span>
          </li>
          <li className="overview-map-tooltip__rows">
            <span className="title">CRM:</span>
            <span className="value">
              {data?.info?.district?.crmNotifications ?? 0}
            </span>
          </li>
        </ul>
      </div>
    );
  } else {
    return (
      <div
        className={getClassNames("general-map-tooltip", [
          [isVisible, "visible"],
        ])}
        style={position}
      >
        <h5>{data?.info?.cityName}</h5>
        <ul className="overview-map-tooltip__info">
          <li className="overview-map-tooltip__rows">
            <span className="title">Toplam Bildirim:</span>
            <span className="value">
              {data?.info?.district?.totalNotifications ?? 0}
            </span>
          </li>
        </ul>
      </div>
    );
  }

  return <></>;
};

export default GeneralMapTooltip;
