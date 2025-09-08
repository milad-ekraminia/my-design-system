import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import PlannedOutageCard from "./card/planned-outage-card";
import { usePlannedOutageCards } from "@/hooks/planned-outage";
import { PlannedOutageCardSvg } from "@/assets/icons/planned-outage-card-svg";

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
      icon: <PlannedOutageCardSvg />,
    },
    {
      key: "GetPlannedStatusCountTwo",
      title: "Onaylanmış Planlı Kesinti Sayısı",
      loader: response?.activePlannedOutage?.isLoading,
      count: response?.activePlannedOutage?.data?.responseList?.[0]?.count,
      icon: <PlannedOutageCardSvg stroke="#47CD89" />,
    },
    {
      key: "GetPlannedStatusCountThree",
      title: "Devam Eden Planlı Kesinti Sayısı",
      loader: response?.energizedOutage?.isLoading,
      count: response?.energizedOutage?.data?.responseList?.[0]?.count,
      icon: <PlannedOutageCardSvg stroke="#667085" />,
    },
  ];

  return (
    <CardsWrapper variant="notification-outage">
      {cardConfigs.map(({ key, title, count, loader, icon }) => {
        if (loader) return <CardWithLoader key={key} />;

        return <PlannedOutageCard key={key} title={title} count={count ?? 0} icon={icon} />;
      })}
    </CardsWrapper>
  );
};

export default PlannedOutageCards;
