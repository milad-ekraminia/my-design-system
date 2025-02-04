import { AyarLarBotCards } from "@/components/pages/ayarlar/ayarlar-bot-cards";
import { AyarLarTopCards } from "@/components/pages/ayarlar/ayarlar-top-cards";
import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";
interface AyarlarCardsProps {
  handleSectionClick: (section: string) => void;
}
export const AyarLarCards = ({ handleSectionClick }: AyarlarCardsProps) => {
  return (
    <>
      <CardsWrapper>
        <AyarLarTopCards handleSectionClick={handleSectionClick} />
      </CardsWrapper>
      <AyarLarBotCards handleSectionClick={handleSectionClick} />
    </>
  );
};
