import Card from "@/components/ui/cards/card";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { calculateChange } from "@/helpers/calculateChange";
import { getTodayDate } from "@/helpers/get-today-date";
import { useDashboardCards } from "@/hooks/dashboard";

const DashboardCards = () => {
  const response = useDashboardCards({
    referenceDate: getTodayDate("-"),
    dateType: 2,
  });

  const cardConfigs = [
    {
      key: "activeUnplannedOutage",
      title: "Devam Eden Plansız Kesinti",
      current: response?.activeUnplannedOutage?.data?.unplannedOutage,
      previous: response?.activeUnplannedOutage?.data?.previousUnplannedOutage,
    },
    {
      key: "activePlannedOutage",
      title: "Devam Eden Planlı Kesinti",
      current: response?.activePlannedOutage?.data?.plannedOutage,
      previous: response?.activePlannedOutage?.data?.previousPlannedOutage,
    },
    {
      key: "energizedOutage",
      title: "Enerjilendirilen Kesinti",
      current: response?.energizedOutage?.data?.energizedOutage,
      previous: response?.energizedOutage?.data?.previousEnergizedOutage,
    },
    {
      key: "activeNotificationCount",
      title: "Aktif Bildirim",
      current: response?.activeNotificationCount?.data?.activeNotificationCount,
      previous: response?.activeNotificationCount?.data?.previousNotificationCount,
    },
  ];

  return (
    <CardsWrapper variant="dashboard">
      {cardConfigs.map(({ key, title, current, previous }) => {
        if (current == null || previous == null) return null;

        const { percentageChange, isIncrease } = calculateChange(current, previous);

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
