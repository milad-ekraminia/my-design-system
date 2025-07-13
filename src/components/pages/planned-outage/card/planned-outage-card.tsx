

interface CardProps {
  title: string;
  count: number;
}

const PlannedOutageCard = ({
  title,
  count,

}: CardProps) => {

  return (
    <div className="information-cards information-cards-planned-outage">
      <h4 className="information-cards__title">{title}</h4>
      <div className="information-cards__content">
        <div className="info-container">
          <div className="chart-container">
            <h1 className="count">{count}</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlannedOutageCard;
