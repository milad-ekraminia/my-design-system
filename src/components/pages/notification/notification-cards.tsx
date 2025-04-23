import Card from "@/components/ui/cards/card";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { calculateChange } from "@/helpers/calculateChange";
import { getTodayDate } from "@/helpers/get-today-date";
import { useNotificationCards } from "@/hooks/notifications";

const NotificationCards = () => {
  const response = useNotificationCards({
    referenceDate: getTodayDate("-"),
    dateType: 2,
  });

  const cardConfigs = [
    {
      key: "activeUnplannedOutage",
      title: "Aktif Bildirim Sayısı",
      current: response?.activeNotificationCount?.data?.activeNotificationCount,
      previous: response?.activeNotificationCount?.data?.previousNotificationCount,
    },
    {
      key: "activePlannedOutage",
      title: "İptal Edilen Bildirim Sayısı",
      current: response?.cancelNotificationCount?.data?.cancelNotificationCount,
      previous: response?.cancelNotificationCount?.data?.previousCount,
    },
    {
      key: "energizedOutage",
      title: "Kesintiye Atanan Bildirim Sayısı",
      current: response?.outagesAssignedNotificationCount?.data?.outagesAssignedNotificationCount,
      previous: response?.outagesAssignedNotificationCount?.data?.previousCount,
    },
  ];


  return (
    <CardsWrapper variant="notification-outage">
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

export default NotificationCards;
