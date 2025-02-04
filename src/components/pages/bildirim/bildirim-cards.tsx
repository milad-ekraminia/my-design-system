import Card from "@/components/ui/card/card";
import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";

const BildirimCards = () => {
  return (
    <CardsWrapper>
      <Card
        title="Aktif Bildirim Sayısı"
        count={360}
        percent="5%"
        periodicCount={250}
      />
      <Card
        title="Aktif Bildirim Sayısı"
        count={360}
        percent="5%"
        periodicCount={250}
      />
      <Card
        title="Aktif Bildirim Sayısı"
        count={360}
        percent="5%"
        periodicCount={250}
      />
    </CardsWrapper>
  );
};

export default BildirimCards;
