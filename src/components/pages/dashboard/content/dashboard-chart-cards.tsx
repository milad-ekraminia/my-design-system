import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";
import SubscribersCountCard from "../chart-cards/subscribers-count-card";
import {
  dashboardOutageRateData,
  dashboardSubscriptionData,
} from "@/helpers/data/dashboard";
import OutageRateCard from "../chart-cards/outage-rate-card";

const DashboardChartCards = () => {
  return (
    <CardsWrapper variant="subs">
      <SubscribersCountCard data={dashboardSubscriptionData} />
      <OutageRateCard data={dashboardOutageRateData} />
    </CardsWrapper>
  );
};

export default DashboardChartCards;
