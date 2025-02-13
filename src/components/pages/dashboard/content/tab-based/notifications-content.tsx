import {
  notificationCountColumns,
  notificationCountMockaData,
} from "@/helpers/data/dashboard";
import DashboardTableHeader from "../dashboard-table-header";
import DashboardMap from "../dashboard-map";
import Table from "@/components/ui/Table/table";

const NotificationsContent = () => {
  return (
    <>
      <DashboardMap />
      <Table
        data={notificationCountMockaData}
        columns={notificationCountColumns}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="150px"
        headerChildren={
          <DashboardTableHeader title="Bildirim Kaynak Sistem Sayısı" />
        }
      />
    </>
  );
};

export default NotificationsContent;
