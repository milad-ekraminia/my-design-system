import { ArrowUpSvg } from "@/assets/icons/arrow-up-svg";
import "./card.scss";

interface CardProps {
  title: string;
  count: number;
  percent: string;
  periodicCount: number;
}

// TODO: CONSIDER MODIFYING HEIGHT
const Card = ({ title, count, percent, periodicCount }: CardProps) => {
  return (
    <div className="information-card">
      <h4 className="title">{title}</h4>
      <div className="content">
        <div className="info-container">
          <h1 className="count">{count}</h1>
          <div className="info">
            <span className="percentage">
              <ArrowUpSvg /> <span>{percent}</span>
            </span>
            <span className="description">Dün Aynı Saatte {periodicCount}</span>
          </div>
        </div>
        {/* TODO: CONSIDER ADDING CHART */}
        <svg
          width="70"
          height="70"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 40C15 30 25 35 35 20C40 12 45 20 50 15"
            stroke="#22C55E"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="40" cy="20" r="2.5" fill="#22C55E" />
        </svg>
      </div>
    </div>
  );
};

export default Card;
