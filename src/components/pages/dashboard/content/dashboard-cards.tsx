
import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { NewCard } from "@/components/ui/cards/new-card";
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
      theme: "redGreen",

      // icon: <CardUnplannedOutageSvg stroke="#667085" />,
    },
    {
      key: "activePlannedOutage",
      title: "Devam Eden Planlı Kesinti",
      loader: response?.activePlannedOutage?.isLoading,
      current: response?.activePlannedOutage?.data?.plannedOutage,
      previous: response?.activePlannedOutage?.data?.previousPlannedOutage,
      theme: "redwithyellow",

      // icon: <PlannedOutageSvg stroke="#2E90FA" width="75" height="76" />,
    },
    {
      key: "energizedOutage",
      title: "Enerjilendirilen Kesinti",
      loader: response?.energizedOutage?.isLoading,
      current: response?.energizedOutage?.data?.energizedOutage,
      previous: response?.energizedOutage?.data?.previousEnergizedOutage,
      theme: "yellowwithred",

      // icon: <EnergizedCardOutageSvg width="75" height="76" />,
    },
    {
      key: "activeNotificationCount",
      title: "Aktif Bildirim",
      loader: response?.activeNotificationCount?.isLoading,
      current: response?.activeNotificationCount?.data?.activeNotificationCount,
      previous:
        response?.activeNotificationCount?.data?.previousNotificationCount,
      theme: "blue",

      // icon: <ActiveNotificationCardSvg />,
    },
  ];

  return (
    <CardsWrapper variant="dashboard">
      {cardConfigs.map(
        ({ key, title, current, previous, loader, theme }) => {
          if (loader) return <CardWithLoader key={key} />;
          if (current == null || previous == null) return null;

          const { percentageChange, isIncrease } = calculateChange(
            current,
            previous
          );

          return (
            <NewCard
              key={key}
              title={title}
              count={current}
              periodicCount={previous}
              percent={percentageChange}
              chartStatus={isIncrease}
              theme={theme}
              // svgIcon={icon}
            />
            // <Card
            //   key={key}
            //   title={title}
            //   count={current}
            //   periodicCount={previous}
            //   percent={percentageChange}
            //   chartStatus={isIncrease}
            //   svgIcon={icon}
            // />
          );
        }
      )}
    </CardsWrapper>
  );
};

export default DashboardCards;
