import Card from "@/components/ui/cards/card";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { dashboardCards } from "@/helpers/data/dashboard";
import { useDashboardCards } from "@/hooks/dashboard";

const DashboardCards = () => {
  console.log("dashboardCards", dashboardCards);

  const response = useDashboardCards({
    referenceDate: "2024-04-20",
    dateType: 2,
  });

  console.log("response", response);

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
