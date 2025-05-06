import Table from "@/components/ui/Table/table";
import {
  notificationCountColumns,
  notificationCountMockaData,
} from "@/helpers/data/dashboard";
import { useNotificationSourceSystemCount } from "@/hooks/dashboard";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardTableHeader from "../dashboard-table-header";

const outageLegendItems = [
  { label: "0 Bildirim", color: "#E4E7EC" },
  { label: "0-1k Bildirim", color: "#D1E9FF" },
  { label: "1k-2k Bildirim", color: "#84CAFF" },
  { label: "2k-3k Bildirim", color: "#2E90FA" },
  { label: "+3k Bildirim", color: "#1570EF" },
];

const NotificationsContent = () => {

  const { data, isLoading } = useNotificationSourceSystemCount();

  console.log("notificationSourceSystemCount : ", data)

  return (
    <>
      <DashboardMap
        title="Bildirim Sürelerine Göre Toplam Bildirim Sayısı"
        legendItems={outageLegendItems}
        isLoading={isLoading}
        data={data}
      />
      <Table
        data={notificationCountMockaData}
        columns={notificationCountColumns}
        isLoading={isLoading}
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
