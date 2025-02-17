import Card from "@/components/ui/cards/card";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { dashboardCards } from "@/helpers/data/dashboard";

const DashboardCards = () => {
  return (
    <CardsWrapper variant="dashboard">
      {dashboardCards.map((card) => {
        return (
          <Card
            chartStatus={card.chartStatus}
            count={card.count}
            key={card.id}
            percent={card.percent}
            title={card.title}
            periodicCount={card.periodicCount}
          />
        );
      })}
    </CardsWrapper>
  );
};

export default DashboardCards;
