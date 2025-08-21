import { ActiveNotificationCardSvg } from "@/assets/icons/active-notification-card-svg";
import { CardUnplannedOutageSvg } from "@/assets/icons/card-unplanned-outage-svg";
import { EnergizedCardOutageSvg } from "@/assets/icons/energized-card-outage-svg";
import { PlannedOutageSvg } from "@/assets/icons/planned-outage-svg";
import Card from "@/components/ui/cards/card";
import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { calculateChange } from "@/helpers/calculateChange";
import { useDashboardCards } from "@/hooks/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

const DashboardCards = () => {
  const context = useTabContext();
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
      icon: <CardUnplannedOutageSvg stroke="#667085" />,
    },
    {
      key: "activePlannedOutage",
      title: "Devam Eden Planlı Kesinti",
      loader: response?.activePlannedOutage?.isLoading,
      current: response?.activePlannedOutage?.data?.plannedOutage,
      previous: response?.activePlannedOutage?.data?.previousPlannedOutage,
      icon: <PlannedOutageSvg stroke="#2E90FA" width="75" height="76" />,
    },
    {
      key: "energizedOutage",
      title: "Enerjilendirilen Kesinti",
      loader: response?.energizedOutage?.isLoading,
      current: response?.energizedOutage?.data?.energizedOutage,
      previous: response?.energizedOutage?.data?.previousEnergizedOutage,
      icon: <EnergizedCardOutageSvg width="75" height="76" />,
    },
    {
      key: "activeNotificationCount",
      title: "Aktif Bildirim",
      loader: response?.activeNotificationCount?.isLoading,
      current: response?.activeNotificationCount?.data?.activeNotificationCount,
      previous:
        response?.activeNotificationCount?.data?.previousNotificationCount,
      icon: <ActiveNotificationCardSvg />,
    },
  ];

  return (
    <CardsWrapper variant="dashboard">
      {cardConfigs.map(({ key, title, current, previous, icon, loader }) => {
        if (loader) return <CardWithLoader key={key} />;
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
            svgIcon={icon}
          />
        );
      })}
    </CardsWrapper>
  );
};

export default DashboardCards;
