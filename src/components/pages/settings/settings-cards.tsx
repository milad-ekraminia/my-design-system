import { SettingsBotCards } from "@/components/pages/settings/cards/settings-bot-cards";
import { SettingsTopCards } from "@/components/pages/settings/cards/settings-top-cards";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
interface SettingsCardsProps {
  handleSectionClick: (section: string) => void;
}
export const SettingsCards = ({ handleSectionClick }: SettingsCardsProps) => {
  return (
    <>
      <CardsWrapper variant="settings">
        <SettingsTopCards handleSectionClick={handleSectionClick} />
      </CardsWrapper>
      <SettingsBotCards handleSectionClick={handleSectionClick} />
    </>
  );
};
