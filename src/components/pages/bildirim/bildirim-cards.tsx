import Card from "@/components/ui/card/card";
import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";

const BildirimCards = () => {
  return (
    <CardsWrapper variant="bildirim-kesinti">
      <Card
        title="Aktif Bildirim Sayısı"
        count={360}
        percent="5%"
        periodicCount={250}
        chartStatus="ascending"
      />
      <Card
        title="Aktif Bildirim Sayısı"
        count={360}
        percent="5%"
        periodicCount={250}
        chartStatus="ascending"
      />
      <Card
        title="Aktif Bildirim Sayısı"
        count={360}
        percent="5%"
        periodicCount={250}
        chartStatus="descending"
      />
    </CardsWrapper>
  );
};

export default BildirimCards;
