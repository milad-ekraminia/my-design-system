import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { usePlannedOutageCards } from "@/hooks/planned-outage";
import { PlannedOutageCardSvg } from "@/assets/icons/planned-outage-card-svg";
import { Card } from "@/components/ui/cards/card";
import { CheckedPlannedOutageCardSvg } from "@/assets/icons/checked-planned-outage-card-svg";
import { TimedPlannedOutageCardSvg } from "@/assets/icons/timed-planned-outage-card-svg";

const PlannedOutageCards = () => {
  const response = usePlannedOutageCards({
    status: [1, 5, 3],
  });
  console.log("🚀 ~ PlannedOutageCards ~ response:", response);

  const cardConfigs = [
    {
      key: "GetPlannedStatusCountOne",
      title: "Onay Bekleyen Planlı Kesinti Sayısı",
      loader: response?.activeUnplannedOutage?.isLoading,
      count: response?.activeUnplannedOutage?.data?.responseList?.[0]?.count,
      icon: <PlannedOutageCardSvg />,
      theme: "justred",
    },
    {
      key: "GetPlannedStatusCountTwo",
      title: "Onaylanmış Planlı Kesinti Sayısı",
      loader: response?.activePlannedOutage?.isLoading,
      count: response?.activePlannedOutage?.data?.responseList?.[0]?.count,
      icon: <CheckedPlannedOutageCardSvg />,
      theme: "justgreen",
    },
    {
      key: "GetPlannedStatusCountThree",
      title: "Devam Eden Planlı Kesinti Sayısı",
      loader: response?.energizedOutage?.isLoading,
      count: response?.energizedOutage?.data?.responseList?.[0]?.count,
      icon: <TimedPlannedOutageCardSvg />,
      theme: "justred",
    },
  ];

  return (
    <CardsWrapper variant="notification-outage">
      {cardConfigs.map(({ key, title, count, loader, icon, theme }) => {
        if (loader) return <CardWithLoader key={key} />;

        return (
          <Card
            key={key}
            title={title}
            count={count ?? 0}
            svgIcon={icon}
            type="plannedOutage"
            theme={theme}
          />
        );
      })}
    </CardsWrapper>
  );
};

export default PlannedOutageCards;
