import { useState } from "react";
import { ShownMessagesSection } from "../messages/shown-messages-section";
import { UnPlannedListMessages } from "./unplanned-list-massages";
interface SmsSectionProps {
  handlebackClick: (section: string) => void;
}
export const UnPlannedSmsSection = ({ handlebackClick }: SmsSectionProps) => {
  // will add type after api
  const [chosenSms, setChosenSms] = useState<any>();
  const handleChosenSms = (sms: string) => {
    console.log("🚀 ~ handleChosenSms ~ sms:", sms);
    setChosenSms(sms);
  };
  return (
    <div className="sms-section">
      <ShownMessagesSection
        chosenSms={chosenSms?.content}
        handlebackClick={handlebackClick}
      />
      <UnPlannedListMessages
        handleChosenSms={handleChosenSms}
        chosenSms={chosenSms}
        setChosenSms={setChosenSms}
      />
    </div>
  );
};
