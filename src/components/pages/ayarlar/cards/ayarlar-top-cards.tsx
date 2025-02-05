import "../ayarlar.scss";
import { ayarlarTopCards } from "@/helpers/data/ayarlar";
import { Button } from "@/components/ui/button/button";
interface AyarlarTopCardsProps {
  handleSectionClick: (section: string) => void;
}
export const AyarLarTopCards = ({
  handleSectionClick,
}: AyarlarTopCardsProps) => {
  return (
    <div className="ayarlar-top-cards-wrapper">
      {ayarlarTopCards.map((item) => (
        <div
          key={item.id}
          className="ayarlar-card-item"
          onClick={() => handleSectionClick("sms")}
        >
          <div className="card-info">
            <h2 className="card-title">{item.title}</h2>
            <p className="card-desscription">{item.deescription}</p>
          </div>
          <Button variant="secondary">{item.btnText}</Button>
        </div>
      ))}
    </div>
  );
};
