import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import SubscribersCountCard from "../sub-cards/subscribers-count-card";
import {
  dashboardOutageRateData,
  dashboardSubscriptionData,
} from "@/helpers/data/dashboard";
import OutageRateCard from "../sub-cards/outage-rate-card";

const DashboardSubCards = () => {
  return (
    <CardsWrapper variant="subs">
      <SubscribersCountCard data={dashboardSubscriptionData} />
      <OutageRateCard data={dashboardOutageRateData} />
    </CardsWrapper>
  );
};

export default DashboardSubCards;
