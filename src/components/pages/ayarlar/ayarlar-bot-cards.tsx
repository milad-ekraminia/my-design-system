import { ayarlarBotCards } from "@/helpers/data/ayarlar";
import "./ayarlar.scss";
import { Button } from "@/components/ui/button/button";
import { MultiUsersSvg } from "@/assets/icons/multi-users-svg";
import { RoleSvg } from "@/assets/icons/role-svg";
interface ayarlarBotCardsProps {
  handleSectionClick: (section: string) => void;
}
export const AyarLarBotCards = ({
  handleSectionClick,
}: ayarlarBotCardsProps) => {
  return (
    <div className="ayarlar-bot-wrapper">
      <button
        className="ayarlar-card-item"
        onClick={() => handleSectionClick("ayarlar-table")}
      >
        <h2 className="card-title">
          <MultiUsersSvg />
          <span className="">{ayarlarBotCards[0].title}</span>
        </h2>
        <div className="card-actions">
          <Button variant="secondary">
            {ayarlarBotCards[0].secondaryBtnText}
          </Button>
          <Button variant="primary">{ayarlarBotCards[0].primaryBtnText}</Button>
        </div>
      </button>
      <button
        className="ayarlar-card-item"
        onClick={() => handleSectionClick("roles-table")}
      >
        <div className="card-info">
          <h2 className="card-title">
            <RoleSvg />
            <span className="">{ayarlarBotCards[1].title}</span>
          </h2>
        </div>
        <Button variant="secondary">
          {ayarlarBotCards[1].secondaryBtnText}
        </Button>
      </button>
    </div>
  );
};
