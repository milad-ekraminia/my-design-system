import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import PlannedOutageCard from "./card/planned-outage-card";
import { usePlannedOutageCards } from "@/hooks/planned-outage";

const PlannedOutageCards = () => {
  const response = usePlannedOutageCards({
    status: [1, 5, 3],
  });

  const cardConfigs = [
    {
      key: "GetPlannedStatusCountOne",
      title: "Onay Bekleyen Planlı Kesinti Sayısı",
      loader: response?.activeUnplannedOutage?.isLoading,
      count: response?.activeUnplannedOutage?.data?.responseList?.[0]?.count,
    },
    {
      key: "GetPlannedStatusCountTwo",
      title: "Onaylanmış Planlı Kesinti Sayısı",
      loader: response?.activePlannedOutage?.isLoading,
      count: response?.activePlannedOutage?.data?.responseList?.[0]?.count,
    },
    {
      key: "GetPlannedStatusCountThree",
      title: "Devam Eden Planlı Kesinti Sayısı",
      loader: response?.energizedOutage?.isLoading,
      count: response?.energizedOutage?.data?.responseList?.[0]?.count,
    },
  ];

  return (
    <CardsWrapper variant="notification-outage">
      {cardConfigs.map(({ key, title, count, loader }) => {
        if (loader) return <CardWithLoader key={key} />;

        return <PlannedOutageCard key={key} title={title} count={count ?? 0} />;
      })}
    </CardsWrapper>
  );
};

export default PlannedOutageCards;
