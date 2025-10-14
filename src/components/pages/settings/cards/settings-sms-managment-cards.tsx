import "../settings.scss";
import { settingsTopCards } from "@/helpers/data/settings";
import { Button } from "@/components/ui/button/button";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { EmailsSvg } from "@/assets/icons/emails-svg";
interface SettingsSmsManagmentCardsProps {
  handleSectionClick: (section: string, title?: string) => void;
}
export const SettingsSmsManagmentCards = ({
  handleSectionClick,
}: SettingsSmsManagmentCardsProps) => {
  return (
    <div className="settings-cards">
      <h2 className="settings-cards__title">
        <span>
          <EmailsSvg />
        </span>
        <span>SMS Yönetimi</span>
      </h2>
      <CardsWrapper variant="settings-sms-cards">
        {settingsTopCards.map((item) => (
          <div className="settings-top-cards" key={item.id}>
            <div className="settings-top-cards__item">
              <div className="settings-top-cards__item-info">
                <h2 className="card-title">{item.title}</h2>
              </div>
              <div className="settings-top-cards__item-actions">
                <Button
                  variant="secondary"
                  onClick={() => handleSectionClick(item.type, item?.title)}
                >
                  {item.btnText}
                </Button>
              </div>
              <div className="settings-top-cards__item-icon"> {item.icon}</div>
            </div>
          </div>
        ))}
      </CardsWrapper>
    </div>
  );
};
