import { ArrowUpSvg } from "@/assets/icons/arrow-up-svg";
import "./card.scss";
import { DescendingChartSvg } from "@/assets/icons/descending-chart-svg";
import { AscendingChartSvg } from "@/assets/icons/ascending-chart-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { ArrowDownSvg } from "@/assets/icons/arrow-down-svg";

interface CardProps {
  title: string;
  count: number;
  percent: string;
  periodicCount: number;
  chartStatus: "ascending" | "descending";
}

const Card = ({
  title,
  count,
  percent,
  periodicCount,
  chartStatus,
}: CardProps) => {
  return (
    <div className="information-card">
      <h4 className="title">{title}</h4>
      <div className="content">
        <div className="info-container">
          <h1 className="count">{count}</h1>
          <div className="info">
            <span
              className={getClassNames("percentage", [
                [chartStatus === "descending", "desc"],
              ])}
            >
              {chartStatus === "ascending" ? <ArrowUpSvg /> : <ArrowDownSvg />}{" "}
              <span>{percent}</span>
            </span>
            <span className="description">Dün Aynı Saatte {periodicCount}</span>
          </div>
        </div>
        {chartStatus === "ascending" ? (
          <DescendingChartSvg />
        ) : (
          <AscendingChartSvg />
        )}
      </div>
    </div>
  );
};

export default Card;
