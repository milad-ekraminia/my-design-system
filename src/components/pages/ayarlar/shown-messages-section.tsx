import { SaveSvg } from "@/assets/icons/save-svg";
import { Button } from "@/components/ui/button/button";
import IphoneMockUp from "@/assets/images/iPhone mockup.svg";

export const ShownMessagesSection = () => {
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
          <div className="sms-texts"></div>
        </div>
      </div>
    </div>
  );
};
