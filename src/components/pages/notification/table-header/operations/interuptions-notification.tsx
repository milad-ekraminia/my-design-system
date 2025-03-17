import Table from "@/components/ui/Table/table";
import {
  interuptionsNotificationColumn,
  interuptionsNotificationData,
} from "@/helpers/data/notification";
interface InteruptionsNotificationProps {
  text: JSX.Element | null;
}
const InteruptionsNotification = ({ text }: InteruptionsNotificationProps) => {
  return (
    <div className="interuptions-notification">
      <span className="interuptions-notification__title">{text}</span>
      <Table
        data={interuptionsNotificationData}
        columns={interuptionsNotificationColumn}
        hasPagination={false}
      />
    </div>
  );
};

export default InteruptionsNotification;
