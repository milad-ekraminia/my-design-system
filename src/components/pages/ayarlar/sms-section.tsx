import { ListMessages } from "./list-messages";
import { ShownMessagesSection } from "./shown-messages-section";

export const SmsSection = () => {
  return (
    <div className="sms-section-wrapper">
      <ShownMessagesSection />
      <ListMessages />
    </div>
  );
};
