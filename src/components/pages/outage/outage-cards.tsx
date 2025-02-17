import Card from "@/components/ui/cards/card";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";

const OutageCards = () => {
  return (
    <CardsWrapper variant="notification-outage">
      <Card
        title="Devam Eden Plansız Kesinti Sayısı"
        count={360}
        percent="5%"
        periodicCount={300}
        chartStatus="ascending"
      />
      <Card
        title="Devam Eden Planlı Kesinti Sayısı"
        count={12}
        percent="10%"
        periodicCount={5}
        chartStatus="ascending"
      />
      <Card
        title="Enerjilendirilen Kesinti Sayısı"
        count={120}
        percent="10%"
        periodicCount={130}
        chartStatus="descending"
      />
    </CardsWrapper>
  );
};

export default OutageCards;
