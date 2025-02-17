import "../settings.scss";
import { settingsTopCards } from "@/helpers/data/settings";
import { Button } from "@/components/ui/button/button";
interface SettingsTopCardsProps {
  handleSectionClick: (section: string) => void;
}
export const SettingsTopCards = ({
  handleSectionClick,
}: SettingsTopCardsProps) => {
  return settingsTopCards.map((item) => (
    <div className="settings-top-cards" key={item.id}>
      <div className="settings-top-cards__item">
        <div className="settings-top-cards__item-info">
          <h2 className="card-title">{item.title}</h2>
          <p className="card-desscription">{item.deescription}</p>
        </div>
        <div className="settings-top-cards__item-actions">
          <Button variant="secondary" onClick={() => handleSectionClick("sms")}>
            {item.btnText}
          </Button>
        </div>
      </div>
    </div>
  ));
};
