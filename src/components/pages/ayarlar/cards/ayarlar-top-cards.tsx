import "../ayarlar.scss";
import { ayarlarTopCards } from "@/helpers/data/ayarlar";
import { Button } from "@/components/ui/button/button";
interface AyarlarTopCardsProps {
  handleSectionClick: (section: string) => void;
}
export const AyarLarTopCards = ({
  handleSectionClick,
}: AyarlarTopCardsProps) => {
  return ayarlarTopCards.map((item) => (
    <div className="ayarlar-top-cards-wrapper" key={item.id}>
      <div className="ayarlar-card-item">
        <div className="card-info">
          <h2 className="card-title">{item.title}</h2>
          <p className="card-desscription">{item.deescription}</p>
        </div>
        <div className="card-actions">
          <Button variant="secondary" onClick={() => handleSectionClick("sms")}>
            {item.btnText}
          </Button>
        </div>
      </div>
    </div>
  ));
};
