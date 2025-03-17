import { SaveSvg } from "@/assets/icons/save-svg";
import { Button } from "@/components/ui/button/button";
import IphoneMockUp from "@/assets/images/iPhone mockup.svg";
import { Messages } from "@/types/components/pages/settings";
import { MessageShape } from "@/assets/icons/messagee-shape";
import { ArrowLeftSvg } from "@/assets/icons/arrow-left-svg";
// will add type after api
interface ShownMessagesSectionProps {
  chosenSms: Messages;
  handlebackClick: (section: string) => void;
}
export const ShownMessagesSection = ({
  chosenSms,
  handlebackClick,
}: ShownMessagesSectionProps) => {
  return (
    <div className="mock-up">
      <div className="mock-up__header">
        <div className="mock-up__header-title">
          <Button
            leftIcon={<ArrowLeftSvg />}
            variant="secondary"
            onClick={() => handlebackClick("")}
          ></Button>
          <h3 className="mock-up__header-title-text">Şablon Önizleme</h3>
        </div>
        <Button variant="secondary" leftIcon={<SaveSvg />}>
          Kaydet
        </Button>
      </div>
      <div className="mock-up__content">
        <div className="mock-up__content-img-wrapper">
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
