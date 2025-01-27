import './ayarlar.scss'
import {  ayarlarTopCards } from '@/helpers/data/ayarlar';
import { Button } from '@/components/ui/button/button';
interface ayarlarTopCardsProps {
  handleSectionClick: (section: string) => void;
}
export const AyarLarTopCards = ({ handleSectionClick }: ayarlarTopCardsProps) => {
  return (
    <div className="ayarlar-top-cards-wrapper">
      {ayarlarTopCards.map((item) => (
        <div key={item.id} className="ayarlar-card-item">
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
