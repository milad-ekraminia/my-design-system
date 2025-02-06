
import Table from "@/components/ui/Table/table";
import { notificationColumns, notificationData } from "@/helpers/data/notification";
import NotificationTableHeader from "./table-header/notification-table-header";

const NotificationTable = () => {
  return (
    <div style={{ gridColumn: "span 12" }} className="">
      <Table
        data={notificationData}
        columns={notificationColumns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<NotificationTableHeader />}
      />
    </div>
  );
};

export default NotificationTable;
