import { settingsBotCards } from "@/helpers/data/settings";
import "../settings.scss";
import { Button } from "@/components/ui/button/button";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
interface SettingsUserManagmentCardsProps {
  handleSectionClick: (section: string, title?: string) => void;
}
export const SettingsUserManagmentCards = ({
  handleSectionClick,
}: SettingsUserManagmentCardsProps) => {
  return (
    <div className="settings-cards">
      <h2 className="settings-cards__title">
        <span>Kullanıcı Yönetimi</span>
      </h2>

      <CardsWrapper variant="settings-user-cards">
        <div className="cards-wrapper__item">
          <div className="cards-wrapper__item-info">
            <span className="cards-wrapper__item-info-title">
              <span>{settingsBotCards[0].title}</span>
            </span>
            <div className="cards-wrapper__item-info-actions">
              <Button
                variant="secondary"
                onClick={() => handleSectionClick("users-table")}
              >
                {settingsBotCards[0].secondaryBtnText}
              </Button>
            </div>
          </div>
          <div className="cards-wrapper__item-icon">
            {settingsBotCards[0].icon}
          </div>
        </div>
        <div className="cards-wrapper__item">
          <div className="cards-wrapper__item-info">
            <span className="cards-wrapper__item-info-title">
              <span>{settingsBotCards[1].title}</span>
            </span>
            <div className="cards-wrapper__item-info-actions">
              <Button
                variant="secondary"
                onClick={() => handleSectionClick("roles-table")}
              >
                {settingsBotCards[1].secondaryBtnText}
              </Button>
            </div>
          </div>
          <div className="cards-wrapper__item-icon">
            {settingsBotCards[1].icon}
          </div>
        </div>
      </CardsWrapper>
    </div>
  );
};
