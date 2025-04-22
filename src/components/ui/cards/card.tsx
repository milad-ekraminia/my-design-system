import { ArrowUpSvg } from "@/assets/icons/arrow-up-svg";
import "./card.scss";
import { DescendingChartSvg } from "@/assets/icons/descending-chart-svg";
import { AscendingChartSvg } from "@/assets/icons/ascending-chart-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { ArrowDownSvg } from "@/assets/icons/arrow-down-svg";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

interface CardProps {
  title: string;
  count: number;
  percent: string;
  periodicCount: number;
  chartStatus?: "ascending" | "descending";
}

const Card = ({
  title,
  count,
  percent,
  periodicCount,
  chartStatus,
}: CardProps) => {
  const context = useTabContext();
  const cardText = [
    "Dün Aynı Zamanda",
    "Geçen Ay Aynı Zamanda",
    "Geçen Yıl Aynı Zamanda",
  ];
  return (
    <div className="information-cards">
      <h4 className="information-cards__title">{title}</h4>
      <div className="information-cards__content">
        <div className="info-container">
          <div className="chart-container">
            <h1 className="count">{count}</h1>
            {chartStatus === "ascending" ? (
              <DescendingChartSvg />
            ) : (
              <AscendingChartSvg />
            )}
          </div>
          <div className="info">
            <span
              className={getClassNames("percentage", [
                [chartStatus === "descending", "desc"],
              ])}
            >
              {chartStatus === "ascending" ? <ArrowUpSvg /> : <ArrowDownSvg />}
              <span>{percent}</span>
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
