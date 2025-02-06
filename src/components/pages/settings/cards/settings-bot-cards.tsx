import { settingsBotCards } from "@/helpers/data/settings";
import "../settings.scss";
import { Button } from "@/components/ui/button/button";
import { MultiUsersSvg } from "@/assets/icons/multi-users-svg";
import { RoleSvg } from "@/assets/icons/role-svg";
interface SettingsBotCardsProps {
  handleSectionClick: (section: string) => void;
}
export const SettingsBotCards = ({
  handleSectionClick,
}: SettingsBotCardsProps) => {
  return (
    <div className="settings-bot-wrapper">
      <button
        className="settings-card-item"
        onClick={() => handleSectionClick("users-table")}
      >
        <h2 className="card-title">
          <MultiUsersSvg />
          <span className="">{settingsBotCards[0].title}</span>
        </h2>
        <div className="card-actions">
          <Button variant="secondary">
            {settingsBotCards[0].secondaryBtnText}
          </Button>
          <Button variant="primary">{settingsBotCards[0].primaryBtnText}</Button>
        </div>
      </button>
      <button
        className="settings-card-item"
        onClick={() => handleSectionClick("roles-table")}
      >
        <div className="card-info">
          <h2 className="card-title">
            <RoleSvg />
            <span className="">{settingsBotCards[1].title}</span>
          </h2>
        </div>
        <Button variant="secondary">
          {settingsBotCards[1].secondaryBtnText}
        </Button>
      </button>
    </div>
  );
};
