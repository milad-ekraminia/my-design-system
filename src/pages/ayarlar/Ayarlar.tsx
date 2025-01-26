import MainLayout from "@/components/layouts/page-layout/main-layout";
import { AyarLarBotCards } from "@/components/pages/ayarlar/ayarlar-bot-cards";
import { AyarLarTopCards } from "@/components/pages/ayarlar/ayarlar-top-cards";
import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";

export const Ayarlar = () => {
  return (
    <MainLayout title="Ayarlar" hasNotification={false}>
      <div className="ayarlar-container">
        <CardsWrapper>
          <AyarLarTopCards />
        </CardsWrapper>
        <AyarLarBotCards />
      </div>
    </MainLayout>
  );
};
