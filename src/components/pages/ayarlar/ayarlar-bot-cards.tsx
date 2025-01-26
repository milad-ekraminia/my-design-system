import { ayarlarBotCards } from "@/helpers/data/ayarlar";
import "./ayarlar.scss";
import { Button } from "@/components/ui/button/button";
export const AyarLarBotCards = () => {
  return (
    <div className="ayarlar-bot-wrapper">
      <div className="ayarlar-card-item">
        <h2 className="card-title">{ayarlarBotCards[0].title}</h2>
        <div className="card-actions">
          <Button variant="secondary">
            {ayarlarBotCards[0].secondaryBtnText}
          </Button>
          <Button variant="primary">{ayarlarBotCards[0].primaryBtnText}</Button>
        </div>
      </div>
      <div className="ayarlar-card-item">
        <div className="card-info">
          <h2 className="card-title">{ayarlarBotCards[1].title}</h2>
        </div>
        <Button variant="secondary">
          {ayarlarBotCards[1].secondaryBtnText}
        </Button>
      </div>
    </div>
  );
};
