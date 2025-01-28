import { useState } from "react";
import { ListMessages } from "./list-messages";
import { ShownMessagesSection } from "./shown-messages-section";
import { Message, Messages } from "@/types/components/pages/ayarlar";

export const SmsSection = () => {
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
      <ShownMessagesSection chosenSms={chosenSms} />
      <ListMessages handleChosenSms={handleChosenSms} chosenSms={chosenSms} />
    </div>
  );
};
