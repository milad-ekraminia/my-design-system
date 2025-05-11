import Card from "@/components/ui/cards/card";
import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { calculateChange } from "@/helpers/calculateChange";
import { useDashboardCards } from "@/hooks/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

const DashboardCards = () => {
  const context = useTabContext();
  console.log("context : ", context);
  const response = useDashboardCards({
    referenceDate: context?.activeDate,
    dateType: context?.activePeriod ?? 1,
  });

  const cardConfigs = [
    {
      key: "activeUnplannedOutage",
      title: "Devam Eden Plansız Kesinti",
      loader: response?.activeUnplannedOutage?.isLoading,
      current: response?.activeUnplannedOutage?.data?.unplannedOutage,
      previous: response?.activeUnplannedOutage?.data?.previousUnplannedOutage,
    },
    {
      key: "activePlannedOutage",
      title: "Devam Eden Planlı Kesinti",
      loader: response?.activePlannedOutage?.isLoading,
      current: response?.activePlannedOutage?.data?.plannedOutage,
      previous: response?.activePlannedOutage?.data?.previousPlannedOutage,
    },
    {
      key: "energizedOutage",
      title: "Enerjilendirilen Kesinti",
      loader: response?.energizedOutage?.isLoading,
      current: response?.energizedOutage?.data?.energizedOutage,
      previous: response?.energizedOutage?.data?.previousEnergizedOutage,
    },
    {
      key: "activeNotificationCount",
      title: "Aktif Bildirim",
      loader: response?.activeNotificationCount?.isLoading,
      current: response?.activeNotificationCount?.data?.activeNotificationCount,
      previous:
        response?.activeNotificationCount?.data?.previousNotificationCount,
    },
  ];

  return (
    <CardsWrapper variant="dashboard">
      {cardConfigs.map(({ key, title, current, previous, loader }) => {
        if (loader) return <CardWithLoader />;
        if (current == null || previous == null) return null;

        const { percentageChange, isIncrease } = calculateChange(
          current,
          previous
        );

        return (
          <Card
            key={key}
            title={title}
            count={current}
            periodicCount={previous}
            percent={percentageChange}
            chartStatus={isIncrease}
          />
        );
      })}
    </CardsWrapper>
  );
};

export default DashboardCards;
