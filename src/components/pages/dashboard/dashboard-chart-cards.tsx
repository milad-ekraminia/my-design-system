import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";
import SubscribersCountCard from "./chart-cards/subscribers-count-card";
import { dashboardSubscriptionData } from "@/helpers/data/dashboard";

const DashboardChartCards = () => {
  return (
    <CardsWrapper>
      <SubscribersCountCard data={dashboardSubscriptionData} />
      <SubscribersCountCard data={dashboardSubscriptionData} />
    </CardsWrapper>
  );
};

export default DashboardChartCards;
