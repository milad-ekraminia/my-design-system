import { settingsBotCards } from "@/helpers/data/settings";
import "../settings.scss";
import { Button } from "@/components/ui/button/button";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { SingleUserSvg } from "@/assets/icons/single-user-svg";
interface SettingsUserManagmentCardsProps {
  handleSectionClick: (section: string, title?: string) => void;
}
export const SettingsUserManagmentCards = ({
  handleSectionClick,
}: SettingsUserManagmentCardsProps) => {
  return (
    <div className="settings-cards">
      <h2 className="settings-cards__title">
        <span>
          <SingleUserSvg height="32" width="32" stroke="#344054" />
        </span>
        <span>Kullanıcı Yönetimi</span>
      </h2>

      <CardsWrapper variant="settings-user-cards">
        <div className="settings-bot-cards__item">
          <div className="settings-bot-cards__item-info">
            <span className="settings-bot-cards__item-info-title">
              <span>{settingsBotCards[0].title}</span>
            </span>
          </div>
          <div className="settings-bot-cards__item-actions">
            <Button
              variant="secondary"
              onClick={() => handleSectionClick("users-table")}
            >
              {settingsBotCards[0].secondaryBtnText}
            </Button>
            <Button variant="primary">
              {settingsBotCards[0].primaryBtnText}
            </Button>
          </div>
          <div className="settings-top-cards__item-icon">
            {settingsBotCards[0].icon}
          </div>
        </div>
        <div className="settings-bot-cards__item">
          <div className="settings-bot-cards__item-info">
            <span className="settings-bot-cards__item-info-title">
              <span>{settingsBotCards[1].title}</span>
            </span>
          </div>
          <div className="settings-bot-cards__item-actions">
            <Button
              variant="secondary"
              onClick={() => handleSectionClick("roles-table")}
            >
              {settingsBotCards[1].secondaryBtnText}
            </Button>
          </div>
          <div className="settings-top-cards__item-icon">
            {settingsBotCards[1].icon}
          </div>
        </div>
      </CardsWrapper>
    </div>
  );
};
