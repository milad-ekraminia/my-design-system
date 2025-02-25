import Card from "@/components/ui/cards/card";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";

const NotificationCards = () => {
  return (
    <CardsWrapper variant="notification-outage">
      <Card
        title="Aktif Bildirim Sayısı"
        count={360}
        percent="5%"
        periodicCount={250}
        chartStatus="ascending"
      />
      <Card
        title="İptal Edilen Bildirim Sayısı"
        count={360}
        percent="5%"
        periodicCount={250}
        chartStatus="ascending"
      />
      <Card
        title="Kesintiye Atanan Bildirim Sayısı "
        count={360}
        percent="5%"
        periodicCount={250}
        chartStatus="descending"
      />
    </CardsWrapper>
  );
};

export default NotificationCards;
