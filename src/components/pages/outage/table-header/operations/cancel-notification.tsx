import Table from "@/components/ui/Table/table";
import {
  CancelNotificationColumn,
  CancelNotificationData,
} from "@/helpers/data/outage";
interface CancelNotificationProps {
  itemAmount: number;
}
const CancelNotification = ({ itemAmount }: CancelNotificationProps) => {
  return itemAmount == 1 ? (
    <p className="operation-notif-body">
      Seçtiğiniz 1234 numaralı bildirim 3456 numaralı kesinti ile
      eşleştirilecektir. Onaylıyor musunuz?
    </p>
  ) : (
    <div className="multiple-cancel-notification">
      <p className="">
        Aşağıdaki kesintiler arşivlenecektir. Onaylıyor musunuz?
      </p>
      <Table
        data={CancelNotificationData}
        columns={CancelNotificationColumn}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        hasPagination={false}
      />
    </div>
  );
};

export default CancelNotification;
