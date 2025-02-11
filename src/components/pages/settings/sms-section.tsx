import { useState } from "react";
import { ListMessages } from "./messages/list-messages";
import { ShownMessagesSection } from "./messages/shown-messages-section";
import { Message, Messages } from "@/types/components/pages/settings";
interface SmsSectionProps {
  handlebackClick: (section: string) => void;
}
export const SmsSection = ({ handlebackClick }: SmsSectionProps) => {
  // will add type after api
  const [chosenSms, setChosenSms] = useState<Messages>({});
  const handleChosenSms = (sms: Message, section: string) => {
    setChosenSms((prev) => ({
      ...prev,
      [section]: sms,
    }));
  };
  return (
    <div className="sms-section-wrapper">
      <ShownMessagesSection
        chosenSms={chosenSms}
        handlebackClick={handlebackClick}
      />
      <ListMessages handleChosenSms={handleChosenSms} chosenSms={chosenSms} />
    </div>
  );
};
