
interface CardProps {
  title: string;
  count: number;
  icon: any;
}

const PlannedOutageCard = ({ title, count, icon }: CardProps) => {
  return (
    <div className="information-cards information-cards-planned-outage">
      <div className="information-cards__header">
        <h4 className="information-cards__title">{title}</h4>
      </div>

      <div className="information-cards__content">
        <div className="info-container">
          <div className="chart-container">
            <h1 className="count">{count}</h1>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlannedOutageCard;
