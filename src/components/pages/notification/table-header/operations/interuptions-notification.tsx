import Table from "@/components/ui/Table/table";
import {
  interuptionsNotificationColumn,
  interuptionsNotificationData,
} from "@/helpers/data/notification";

const InteruptionsNotification = () => {
  return (
    <div className="interuptions-notification">
      <span className="interuptions-notification__title">
        Seçtiğiniz 1234 numaralı bildirim 3456 numaralı kesintiye bağlanacaktır.
        Onaylıyor musunuz?
      </span>
      <Table
        data={interuptionsNotificationData}
        columns={interuptionsNotificationColumn}
        hasPagination={false}
      />
    </div>
  );
};

export default InteruptionsNotification;
