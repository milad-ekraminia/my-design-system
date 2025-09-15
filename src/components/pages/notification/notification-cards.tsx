import { ActiveNotificationCardSvg } from "@/assets/icons/active-notification-card-svg";
import { AssignedNotificationSvg } from "@/assets/icons/assigned-notification-svg";
import { CancelledNotificationSvg } from "@/assets/icons/cancelled-notification-svg";
import Card from "@/components/ui/cards/card";
import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
// import { NewCard } from "@/components/ui/cards/new-card";
import { calculateChange } from "@/helpers/calculateChange";
import { getTodayDate } from "@/helpers/get-today-date";
import { useNotificationCards } from "@/hooks/notifications";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

const NotificationCards = () => {
  const context = useTabContext();
  const response = useNotificationCards({
    referenceDate: getTodayDate("-"),
    dateType: context?.activePeriod ?? 1,
  });

  const cardConfigs = [
    {
      key: "activeUnplannedOutage",
      title: "Aktif Bildirim Sayısı",
      loader: response?.activeNotificationCount?.isLoading,
      current: response?.activeNotificationCount?.data?.activeNotificationCount,
      previous:
        response?.activeNotificationCount?.data?.previousNotificationCount,
      // icon: <ActiveNotificationCardSvg width='48' height='48' />,
      icon: <ActiveNotificationCardSvg  />,
      hasInfo: true,
    },
    {
      key: "activePlannedOutage",
      title: "İptal Edilen Bildirim Sayısı",
      loader: response?.cancelNotificationCount?.isLoading,
      current: response?.cancelNotificationCount?.data?.cancelNotificationCount,
      previous: response?.cancelNotificationCount?.data?.previousCount,
      // icon: <CancelledNotificationSvg width='48' height='48' />,
      icon: <CancelledNotificationSvg />,
    },
    {
      key: "energizedOutage",
      title: "Kesintiye Atanan Bildirim Sayısı",
      loader: response?.outagesAssignedNotificationCount?.isLoading,
      current:
        response?.outagesAssignedNotificationCount?.data
          ?.outagesAssignedNotificationCount,
      previous: response?.outagesAssignedNotificationCount?.data?.previousCount,
      // icon: <AssignedNotificationSvg width='48' height='48' />,
      icon: <AssignedNotificationSvg  />,
    },
  ];

  return (
    <CardsWrapper variant="notification-outage">
      {cardConfigs.map(
        ({ key, title, current, previous, icon, loader, hasInfo }) => {
          if (loader) return <CardWithLoader key={key} />;
          if (current == null || previous == null) return null;

          const { percentageChange, isIncrease } = calculateChange(
            current,
            previous
          );

          return (
            // <NewCard
            //   key={key}
            //   title={title}
            //   count={current}
            //   periodicCount={previous}
            //   percent={percentageChange}
            //   chartStatus={isIncrease}
            //   svgIcon={icon}
            //   hasInfo={hasInfo ?? false}
            // />
            <Card
              key={key}
              title={title}
              count={current}
              periodicCount={previous}
              percent={percentageChange}
              chartStatus={isIncrease}
              svgIcon={icon}
              hasInfo={hasInfo ?? false}
            />
          );
        }
      )}
    </CardsWrapper>
  );
};

export default NotificationCards;
