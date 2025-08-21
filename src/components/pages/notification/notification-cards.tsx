import { CardUnplannedOutageSvg } from "@/assets/icons/card-unplanned-outage-svg";
import Card from "@/components/ui/cards/card";
import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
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
      icon: <CardUnplannedOutageSvg stroke="#667085" />,
    },
    {
      key: "activePlannedOutage",
      title: "İptal Edilen Bildirim Sayısı",
      loader: response?.cancelNotificationCount?.isLoading,
      current: response?.cancelNotificationCount?.data?.cancelNotificationCount,
      previous: response?.cancelNotificationCount?.data?.previousCount,
      icon: <CardUnplannedOutageSvg stroke="#667085" />,
    },
    {
      key: "energizedOutage",
      title: "Kesintiye Atanan Bildirim Sayısı",
      loader: response?.outagesAssignedNotificationCount?.isLoading,
      current:
        response?.outagesAssignedNotificationCount?.data
          ?.outagesAssignedNotificationCount,
      previous: response?.outagesAssignedNotificationCount?.data?.previousCount,
      icon: <CardUnplannedOutageSvg stroke="#667085" />,
    },
  ];

  return (
    <CardsWrapper variant="notification-outage">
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

export default NotificationCards;
