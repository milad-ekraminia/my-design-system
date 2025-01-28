import { SaveSvg } from "@/assets/icons/save-svg";
import { Button } from "@/components/ui/button/button";
import IphoneMockUp from "@/assets/images/iPhone mockup.svg";
import { Messages } from "@/types/components/pages/ayarlar";
import { MessageShape } from "@/assets/icons/messagee-shape";
// will add type after api
interface ShownMessagesSectionProps {
  chosenSms: Messages;
}
export const ShownMessagesSection = ({
  chosenSms,
}: ShownMessagesSectionProps) => {
  return (
    <div className="mock-up">
      <div className="header">
        <h3 className="title">Şablon Önizleme</h3>
        <Button variant="secondary" leftIcon={<SaveSvg />}>
          Kaydet
        </Button>
      </div>
      <div className="content">
        <div className="mock-up-img-wrapper">
          <img src={IphoneMockUp} alt="mock-up" className="mock-up-img" />
          {chosenSms && (
            <div className="sms-texts">
              <div className="date">
                <span className="">Today 3:25 PM</span>
              </div>
              {Object.entries(chosenSms).map(([key, value]) => (
                <div key={key} className="sms-texts-item">
                  <span className="description">{value?.text}</span>
                  <div className="message-shape">
                    <MessageShape />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
