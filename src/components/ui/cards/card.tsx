import { ArrowUpSvg } from "@/assets/icons/arrow-up-svg";
import "./card.scss";
import { getClassNames } from "@/helpers/get-class-names";
import { ArrowDownSvg } from "@/assets/icons/arrow-down-svg";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { AlertSvg } from "@/assets/icons/alert-svg";

interface CardProps {
  title: string;
  count: number;
  percent: number;
  periodicCount: number;
  chartStatus: boolean | 0;
  svgIcon?: any;
  hasInfo?: boolean;
}

const Card = ({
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
            <h1 className="count">{count}</h1>
            {svgIcon}
          </div>
          <div className="info">
            <span
              className={getClassNames("percentage", [
                [isNeutral, "neutral"],
                [!isNeutral && !isUp, "desc"],
                [!isNeutral && isUp, "asc"],
              ])}
            >
              {isNeutral ? "-" : isUp ? <ArrowUpSvg /> : <ArrowDownSvg />}
              <span>{percent}%</span>
            </span>
            <span className="description">
              <span>
                {context && context?.activePeriod
                  ? cardText[context?.activePeriod - 1]
                  : "Dün Aynı Zamanda"}{" "}
              </span>

              <span>{periodicCount}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
