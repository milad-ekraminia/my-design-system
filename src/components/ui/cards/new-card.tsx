import { AlertSvg } from "@/assets/icons/alert-svg";
import { ArrowDownSvg } from "@/assets/icons/arrow-down-svg";
import { ShortArrowUpSvg } from "@/assets/icons/short-arrow-up-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

interface CardProps {
  title: string;
  count: number;
  percent: number;
  periodicCount: number;
  chartStatus: boolean | 0;
  svgIcon?: any;
  hasInfo?: boolean;
}
export const NewCard = ({
  title,
  count,
  percent,
  periodicCount,
  chartStatus,
  svgIcon,
  hasInfo = false,
}: CardProps) => {
  const context = useTabContext();
  const cardText = [
    "Dün Aynı Zamanda",
    "Geçen Ay Aynı Zamanda",
    "Geçen Yıl Aynı Zamanda",
  ];
  const isNeutral = chartStatus === 0 && percent === 0;
  const isUp = chartStatus !== 0 && percent !== 0 && chartStatus;
  return (
    <div className="information-cards">
      <div className="information-cards__header">
        <span className="information-cards__header-title">{title}</span>
        {hasInfo ? <AlertSvg stroke="#98A2B3" width="20" height="20" /> : null}
      </div>
      <div className="information-cards__content">
        <div className="info-container">
          <div className="chart-container">
            <div className="value">
              <h1 className="count">{count}</h1>
              <span
                className={getClassNames("percentage", [
                  [isNeutral, "neutral"],
                  [!isNeutral && !isUp, "desc"],
                  [!isNeutral && isUp, "asc"],
                ])}
              >
                {isNeutral ? (
                  "-"
                ) : isUp ? (
                  <ShortArrowUpSvg />
                ) : (
                  <ArrowDownSvg />
                )}
                <span>{percent}%</span>
              </span>
            </div>
            {svgIcon}
          </div>
          <div className="info">
            <span className="description">
              <span className="value">{periodicCount}</span>

              <span className="text">
                {context && context?.activePeriod
                  ? cardText[context?.activePeriod - 1]
                  : "Dün Aynı Zamanda"}{" "}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
